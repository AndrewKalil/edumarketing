// Records a platform_status row through PostgREST with the service key.
// Usage: node scripts/backup/record-status.ts <key> <ok|fail> [bytes]
// Env: SUPABASE_URL, SERVICE_ROLE_KEY
const [key, outcome, bytes] = process.argv.slice(2);
const { SUPABASE_URL, SERVICE_ROLE_KEY } = process.env;

if (!key || (outcome !== "ok" && outcome !== "fail") || !SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("Usage: record-status.ts <key> <ok|fail> [bytes]; env SUPABASE_URL, SERVICE_ROLE_KEY");
  process.exit(2);
}

const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/record_platform_status`, {
  method: "POST",
  headers: {
    apikey: SERVICE_ROLE_KEY,
    authorization: `Bearer ${SERVICE_ROLE_KEY}`,
    "content-type": "application/json",
  },
  body: JSON.stringify({
    p_key: key,
    p_value: { ok: outcome === "ok", ...(bytes ? { bytes: Number(bytes) } : {}) },
  }),
});

if (!response.ok) {
  console.error(`record_platform_status failed: ${response.status} ${await response.text()}`);
  process.exit(1);
}
