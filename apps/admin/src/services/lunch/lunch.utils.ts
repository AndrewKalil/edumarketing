import type { Json } from "@edumarketing/backend/types";

import type { RepeatLunchWeekResult } from "./lunch.types";

const toStringList = (value: Json | undefined): string[] =>
  Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === "string") : [];

// The RPC returns { created: [...], skipped: [...] } as jsonb.
export const toRepeatLunchWeekResult = (data: Json): RepeatLunchWeekResult => {
  const record = typeof data === "object" && data !== null && !Array.isArray(data) ? data : {};
  return { created: toStringList(record.created), skipped: toStringList(record.skipped) };
};
