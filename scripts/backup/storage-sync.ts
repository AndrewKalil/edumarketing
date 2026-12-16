// Copies Storage objects to R2 (key = bucket/path), skipping ones already there, and writes a manifest.
// Usage: node scripts/backup/storage-sync.ts [--restore]
// Env: SUPABASE_URL, SERVICE_ROLE_KEY, R2_ENDPOINT, R2_KEY, R2_SECRET
// Deletions in Supabase are not propagated; an R2 lifecycle rule expires objects after 30 days.
import { writeFileSync, mkdirSync } from "node:fs";
import {
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { createClient } from "@supabase/supabase-js";

const BUCKETS = ["images", "documents"];
const R2_BUCKET = "edumarketing-backup";
const PAGE_SIZE = 100;
const R2_REGION = "auto";

interface ManifestEntry {
  bucket: string;
  path: string;
  size: number;
  contentType?: string;
  etag: string | null;
}

type StoredObject = Pick<ManifestEntry, "path" | "size" | "contentType">;

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    console.error(`${name} is required`);
    process.exit(2);
  }
  return value;
};

const supabase = createClient(required("SUPABASE_URL"), required("SERVICE_ROLE_KEY"));
const r2 = new S3Client({
  region: R2_REGION,
  endpoint: required("R2_ENDPOINT"),
  credentials: { accessKeyId: required("R2_KEY"), secretAccessKey: required("R2_SECRET") },
});

// Walks a bucket folder by folder (Storage lists one level at a time).
const listObjects = async (bucket: string, prefix = ""): Promise<StoredObject[]> => {
  const found: StoredObject[] = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(prefix, { limit: PAGE_SIZE, offset });
    if (error) throw error;
    if (!data || data.length === 0) break;
    for (const entry of data) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.id === null) found.push(...(await listObjects(bucket, path)));
      else {
        found.push({ path, size: Number(entry.metadata?.size ?? 0), contentType: entry.metadata?.mimetype });
      }
    }
    if (data.length < PAGE_SIZE) break;
  }
  return found;
};

const existsInR2 = async (key: string): Promise<string | null | false> => {
  try {
    const head = await r2.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key: key }));
    return head.ETag ?? null;
  } catch {
    return false;
  }
};

const backup = async (): Promise<void> => {
  const manifest: ManifestEntry[] = [];
  let copied = 0;
  let skipped = 0;
  for (const bucket of BUCKETS) {
    for (const object of await listObjects(bucket)) {
      const key = `${bucket}/${object.path}`;
      let etag = await existsInR2(key);
      if (etag === false) {
        const { data, error } = await supabase.storage.from(bucket).download(object.path);
        if (error) throw error;
        const body = Buffer.from(await data.arrayBuffer());
        const put = await r2.send(new PutObjectCommand({ Bucket: R2_BUCKET, Key: key, Body: body }));
        etag = put.ETag ?? null;
        copied += 1;
      } else {
        skipped += 1;
      }
      manifest.push({ bucket, ...object, etag });
    }
  }
  const ts = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  mkdirSync("backup", { recursive: true });
  writeFileSync(`backup/manifest-${ts}.json`, JSON.stringify(manifest, null, 2));
  console.log(`storage-sync: ${copied} copied, ${skipped} skipped, ${manifest.length} in manifest`);
};

// Re-uploads every object in the newest R2 listing back to Supabase Storage using a manifest file.
const restore = async (manifestPath: string): Promise<void> => {
  const { readFileSync } = await import("node:fs");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as ManifestEntry[];
  for (const entry of manifest) {
    const object = await r2.send(
      new GetObjectCommand({ Bucket: R2_BUCKET, Key: `${entry.bucket}/${entry.path}` }),
    );
    const body = Buffer.from(await object.Body!.transformToByteArray());
    // upsert: a restored database already holds the file's row, so a plain upload would be refused as a duplicate.
    // contentType: without it Storage files everything as plain text.
    const { error } = await supabase.storage
      .from(entry.bucket)
      .upload(entry.path, body, { upsert: true, contentType: entry.contentType });
    if (error) throw error;
  }
  console.log(`storage-sync: restored ${manifest.length} objects`);
};

if (process.argv.includes("--restore")) {
  const manifestPath = process.argv.find((arg) => arg.endsWith(".json"));
  if (!manifestPath) {
    console.error("--restore needs a manifest path: storage-sync.ts --restore backup/manifest-….json");
    process.exit(2);
  }
  await restore(manifestPath);
} else {
  await backup();
}
