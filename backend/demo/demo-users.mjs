// Creates (or resets the password of) the three Demo Academy accounts. No email is sent.
// Passwords come from the environment and are never printed. Usage: node demo/demo-users.mjs [--local]
import { getTarget } from "./demo-env.mjs";

const USERS = [
  { id: "00000000-0000-0000-0000-0000000000d1", email: "demo-admin@example.com", name: "Demo Admin", passwordVar: "DEMO_ADMIN_PASSWORD" },
  { id: "00000000-0000-0000-0000-0000000000d2", email: "demo-editor@example.com", name: "Demo Editor", passwordVar: "DEMO_EDITOR_PASSWORD" },
  { id: "00000000-0000-0000-0000-0000000000d3", email: "demo-coach@example.com", name: "Demo Coach", passwordVar: "DEMO_COACH_PASSWORD" },
];

const missing = USERS.filter((user) => !process.env[user.passwordVar]).map((user) => user.passwordVar);
if (missing.length > 0) throw new Error(`Set ${missing.join(", ")} first.`);

const { url, serviceKey } = await getTarget();
const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, "Content-Type": "application/json" };
const send = (path, method, body) =>
  fetch(`${url}/auth/v1/admin/users${path}`, { method, headers, body: body && JSON.stringify(body) });

for (const user of USERS) {
  const account = {
    email: user.email,
    password: process.env[user.passwordVar],
    email_confirm: true,
    user_metadata: { full_name: user.name },
  };
  const existing = await send(`/${user.id}`, "GET");
  const response = existing.ok
    ? await send(`/${user.id}`, "PUT", account)
    : await send("", "POST", { id: user.id, ...account });
  if (!response.ok) throw new Error(`${user.email}: ${response.status} ${(await response.json()).msg ?? ""}`);
  console.log(`${user.email}: ${existing.ok ? "updated" : "created"}`);
}
