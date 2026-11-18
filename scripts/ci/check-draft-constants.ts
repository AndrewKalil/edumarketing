// Compares draft constants: TypeScript <-> contracts/draft-constants.json <-> SQL migrations.
// Run: pnpm check:draft-constants (Node strips the types; no database needed).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

interface ContractEntry {
  value: number;
  sqlFunction: string | null;
  pending?: boolean;
}

const ROOT = process.cwd();
const CONSTANTS_PATH = join(ROOT, "packages/domain/src/draft/draft.constants.ts");
const CONTRACT_PATH = join(ROOT, "packages/domain/contracts/draft-constants.json");
const MIGRATIONS_DIR = join(ROOT, "backend/supabase/migrations");

const readTypeScriptConstants = (): Record<string, number> => {
  const source = readFileSync(CONSTANTS_PATH, "utf8");
  const constants: Record<string, number> = {};
  for (const match of source.matchAll(/^export const ([A-Z_]+) = (\d+);/gm)) {
    constants[match[1]] = Number(match[2]);
  }
  return constants;
};

const readSqlConstants = (): Record<string, number> => {
  const constants: Record<string, number> = {};
  const files = readdirSync(MIGRATIONS_DIR).filter((file) => file.endsWith(".sql"));
  for (const file of files) {
    const sql = readFileSync(join(MIGRATIONS_DIR, file), "utf8");
    const pattern = /create (?:or replace )?function (\w+)\(\)\s+returns int\b[^;]*?select\s+(\d+)/gi;
    for (const match of sql.matchAll(pattern)) {
      constants[match[1]] = Number(match[2]);
    }
  }
  return constants;
};

const typeScript = readTypeScriptConstants();
const sql = readSqlConstants();
const contract = JSON.parse(readFileSync(CONTRACT_PATH, "utf8")) as Record<string, ContractEntry>;
const errors: string[] = [];

for (const [name, entry] of Object.entries(contract)) {
  if (typeScript[name] !== entry.value) {
    errors.push(`${name}: TypeScript has ${typeScript[name]}, contract has ${entry.value}`);
  }
  if (entry.pending === true || entry.sqlFunction === null) continue;
  if (sql[entry.sqlFunction] !== entry.value) {
    errors.push(`${name}: SQL ${entry.sqlFunction}() has ${sql[entry.sqlFunction]}, contract has ${entry.value}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Draft constants match (${Object.keys(contract).length} checked, pending ones skip SQL).`);
