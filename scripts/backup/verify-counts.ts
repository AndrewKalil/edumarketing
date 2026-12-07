// Compares row counts of every public table between two databases (source = live, target = restored).
// Usage: node scripts/backup/verify-counts.ts <source-db-url> <target-db-url>
// Needs psql on the PATH. Exit 1 on any difference.
import { execFileSync } from "node:child_process";

const [sourceUrl, targetUrl] = process.argv.slice(2);
if (!sourceUrl || !targetUrl) {
  console.error("Usage: verify-counts.ts <source-db-url> <target-db-url>");
  process.exit(2);
}

const psql = (url: string, sql: string): string =>
  execFileSync("psql", [url, "-At", "-v", "ON_ERROR_STOP=1", "-c", sql], { encoding: "utf8" }).trim();

const TABLES_SQL =
  "select table_name from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE' order by 1";

const countRows = (url: string, table: string): number =>
  Number(psql(url, `select count(*) from public."${table}"`));

const tables = psql(sourceUrl, TABLES_SQL).split(/\r?\n/).filter(Boolean);
const mismatches: string[] = [];
for (const table of tables) {
  const source = countRows(sourceUrl, table);
  const target = countRows(targetUrl, table);
  if (source !== target) mismatches.push(`${table}: source ${source}, target ${target}`);
}

if (mismatches.length > 0) {
  console.error(`verify-counts: ${mismatches.length} table(s) differ\n${mismatches.join("\n")}`);
  process.exit(1);
}
console.log(`verify-counts: ${tables.length} tables match`);
