import { ChangeState, DraftStatus } from "@edumarketing/domain";
import type { JsonValue } from "@edumarketing/domain";

import { CHANGE_TABLE_LABELS } from "~constants";

import { CHANGE_OP_TO_DB, CONSTRAINT_MESSAGES, NETWORK_ERROR_CODE } from "./drafts.constants";
import type {
  ApprovalDraft,
  DraftChangeInput,
  DraftRpcErrorSource,
  PublishError,
  PublishMergeResult,
  PublishResult,
  RecordChangesPayloadEntry,
  ToApprovalDraftsOptions,
  ValidatePublishResult,
} from "./drafts.types";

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

const CONSTRAINT_NAME_PATTERN = /constraint "([^"]+)"/;

// DEPENDENCY_MISSING carries the missing change ids as a JSON array in `details`.
export const parseMissingDependencyIds = (details: string | null): string[] => {
  if (details === null) return [];
  try {
    const parsed: unknown = JSON.parse(details);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
};

// The database message is raw SQL text; known constraints get a friendly sentence instead.
export const toFriendlyMessage = (message: string): string => {
  const constraint = CONSTRAINT_NAME_PATTERN.exec(message)?.[1];
  return (constraint ? CONSTRAINT_MESSAGES[constraint] : undefined) ?? message;
};

const asString = (value: JsonValue | undefined): string | null => (typeof value === "string" ? value : null);

const asNumber = (value: JsonValue | undefined): number => (typeof value === "number" ? value : 0);

// Expects camelized input (see camelizeJson).
export const toPublishErrors = (value: JsonValue | undefined): PublishError[] => {
  if (!Array.isArray(value)) return [];
  return value.filter(isPlainObject).map((entry) => ({
    changeId: asString(entry.changeId),
    tableName: asString(entry.table),
    rowId: asString(entry.rowId),
    field: asString(entry.field),
    code: asString(entry.code) ?? "",
    message: toFriendlyMessage(asString(entry.message) ?? ""),
  }));
};

export const toValidateResult = (value: JsonValue | null): ValidatePublishResult => {
  const camelized = camelizeJson(value);
  if (!isPlainObject(camelized)) return { isOk: false, errors: [] };
  return { isOk: camelized.ok === true, errors: toPublishErrors(camelized.errors) };
};

const toMergeResult = (value: JsonValue | undefined): PublishMergeResult => {
  if (!isPlainObject(value)) return { checked: 0, dropped: 0, conflictedDrafts: [] };
  const drafts = Array.isArray(value.conflictedDrafts) ? value.conflictedDrafts : [];
  return {
    checked: asNumber(value.checked),
    dropped: asNumber(value.dropped),
    conflictedDrafts: drafts.filter((id): id is string => typeof id === "string"),
  };
};

export const toPublishResult = (value: JsonValue | null): PublishResult => {
  const camelized = camelizeJson(value);
  if (!isPlainObject(camelized)) return { version: 0, published: 0, merge: toMergeResult(undefined) };
  return {
    version: asNumber(camelized.version),
    published: asNumber(camelized.published),
    merge: toMergeResult(camelized.merge),
  };
};

export const toApprovalDrafts = (options: ToApprovalDraftsOptions): ApprovalDraft[] => {
  const { rows, profiles, staleBefore } = options;
  const names = new Map(profiles.map((profile) => [profile.userId, profile.fullName]));
  return rows
    .filter((row) => row.status !== `${DraftStatus.Open}` || row.createdAt < staleBefore)
    .map((row) => {
      const pending = row.draftChanges.filter((change) => change.state === `${ChangeState.Pending}`);
      return {
        id: row.id,
        ownerId: row.ownerId,
        ownerName: names.get(row.ownerId) ?? null,
        status: row.status,
        submittedAt: row.submittedAt,
        createdAt: row.createdAt,
        note: row.submitNote,
        changeCount: pending.length,
        areas: [...new Set(pending.map((change) => CHANGE_TABLE_LABELS[change.tableName] ?? change.tableName))],
      };
    });
};
