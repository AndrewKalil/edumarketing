import type { JsonValue } from "@edumarketing/domain";

// The caller guarantees TValue is already JSON-shaped when no toJson is given.
export const toJsonIdentity = <TValue,>(value: TValue): JsonValue | null =>
  value as unknown as JsonValue | null;

export const emptyToNull = (value: string | null): string | null => (value === "" ? null : value);
