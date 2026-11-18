import type { JsonValue } from "@edumarketing/domain";

import { CHANGE_OP_TO_DB, NETWORK_ERROR_CODE } from "./drafts.constants";
import type { DraftChangeInput, DraftRpcErrorSource, RecordChangesPayloadEntry } from "./drafts.types";

// Typed RPC failure: executeQuery would drop `code` and `details`, which LOCKED and cast failures need.
export class DraftRpcError extends Error {
  readonly code: string;
  readonly details: string | null;
  readonly isNetworkError: boolean;

  constructor(source: DraftRpcErrorSource) {
    super(source.message);
    this.name = "DraftRpcError";
    this.code = source.code ?? NETWORK_ERROR_CODE;
    this.details = source.details ?? null;
    this.isNetworkError =
      this.code === NETWORK_ERROR_CODE || (typeof navigator !== "undefined" && !navigator.onLine);
  }
}

export const toDraftRpcError = (source: DraftRpcErrorSource): DraftRpcError => new DraftRpcError(source);

const toSnakeCase = (value: string): string => value.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase();

const toCamelCase = (value: string): string =>
  value.replace(/_+([a-z0-9])/g, (_match, character: string) => character.toUpperCase());

const isPlainObject = (value: unknown): value is Record<string, JsonValue> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Top-level keys only: nested jsonb columns (theme tokens, focal point) keep their own key style.
export const toSnakeCaseKeys = (row: Record<string, JsonValue>): Record<string, JsonValue> =>
  Object.fromEntries(Object.entries(row).map(([key, value]) => [toSnakeCase(key), value]));

// Deep: mirrors what executeQuery does to server rows, so queued values overlay like server ones.
export const camelizeJson = (value: JsonValue | null): JsonValue | null => {
  if (Array.isArray(value)) return value.map(camelizeJson);
  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [toCamelCase(key), camelizeJson(inner)]),
    );
  }
  return value;
};

export const toRecordChangesPayload = (changes: DraftChangeInput[]): RecordChangesPayloadEntry[] =>
  changes.map((change) => ({
    op: CHANGE_OP_TO_DB[change.op],
    table: change.tableName,
    row_id: change.rowId,
    field: change.field,
    value: change.value,
  }));
