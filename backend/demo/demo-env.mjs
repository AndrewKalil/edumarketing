// Where the demo scripts write: the local stack with --local, otherwise the staging project named in
// SUPABASE_PROJECT_REF, using SUPABASE_ACCESS_TOKEN (load supabase/.env.staging first).
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BACKEND = join(dirname(fileURLToPath(import.meta.url)), "..");
const STAGING_PROJECT_REF = "qhmsqwzsmlnbtbuvxoev";

export const getTarget = async () => {
  if (process.argv.includes("--local")) {
    const status = JSON.parse(
      execSync("pnpm exec supabase status -o json", {
        cwd: BACKEND,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }),
    );
    return { url: status.API_URL, serviceKey: status.SERVICE_ROLE_KEY };
  }

  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) throw new Error("SUPABASE_ACCESS_TOKEN is not set. Load supabase/.env.staging first.");
  const response = await fetch(`https://api.supabase.com/v1/projects/${STAGING_PROJECT_REF}/api-keys?reveal=true`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error(`Could not read the project keys: ${response.status}`);
  const keys = await response.json();
  const serviceKey = keys.find((key) => key.name === "service_role")?.api_key;
  if (!serviceKey) throw new Error("The project has no service_role key.");
  return { url: `https://${STAGING_PROJECT_REF}.supabase.co`, serviceKey };
};
