// Uploads the Demo Academy images and documents listed in demo-files.json (the upload loop of
// seed-assets/upload-seed-files.mjs, with a remote target). Usage: node demo/upload-demo-files.mjs [--local]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { getTarget } from "./demo-env.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const DEMO_SCHOOL_ID = "10000000-0000-0000-0000-000000000002";

const files = JSON.parse(readFileSync(join(HERE, "demo-files.json"), "utf8"));
const { url, serviceKey } = await getTarget();

for (const { file, path, bucket, type } of files) {
  if (!path.startsWith(`${DEMO_SCHOOL_ID}/`)) throw new Error(`Not a demo school path: ${path}`);
  const response = await fetch(`${url}/storage/v1/object/${bucket}/${path}`, {
    method: "POST",
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": type, "x-upsert": "true" },
    body: readFileSync(join(HERE, "images", file)),
  });
  if (!response.ok) throw new Error(`${file}: ${response.status} ${await response.text()}`);
}
console.log(`uploaded ${files.length} files`);
