// LOCAL DEV ONLY. Uploads every seeded file (documents, lunch, people, uniforms) to the local Storage
// so the media rows loaded by `pnpm db:reset` resolve. Run after the stack is up: pnpm seed:files
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const FOLDERS = [
  { folder: "documents", manifest: "documents-files.json", bucket: "documents" },
  { folder: "lunch", manifest: "lunch-files.json", bucket: "images" },
  { folder: "people", manifest: "people-files.json", bucket: "images" },
  { folder: "uniforms", manifest: "uniforms-files.json", bucket: "images" },
];
const MIME_TYPES = { ".jpg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf" };

const status = JSON.parse(
  execSync("pnpm exec supabase status -o json", {
    cwd: join(HERE, ".."),
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);

for (const { folder, manifest, bucket } of FOLDERS) {
  const files = JSON.parse(readFileSync(join(HERE, folder, manifest), "utf8"));
  for (const { file, path } of files) {
    const response = await fetch(`${status.API_URL}/storage/v1/object/${bucket}/${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${status.SERVICE_ROLE_KEY}`,
        "Content-Type": MIME_TYPES[extname(file)],
        "x-upsert": "true",
      },
      body: readFileSync(join(HERE, folder, file)),
    });
    if (!response.ok) throw new Error(`${folder}/${file}: ${response.status} ${await response.text()}`);
  }
  console.log(`${folder}: uploaded ${files.length} files`);
}
