import type { JsonValue } from "@edumarketing/domain";

import { ValueKind } from "./ChangeValue.types";
import { ISO_DATE_PATTERN } from "./DateValue/DateValue.constants";

export const getValueKind = (value: JsonValue | null): ValueKind => {
  if (value === null || value === "") return ValueKind.Empty;
  if (typeof value === "boolean") return ValueKind.Boolean;
  if (typeof value === "string" && ISO_DATE_PATTERN.test(value)) return ValueKind.Date;
  return ValueKind.Text;
};

// "2025-08-11" is a calendar date, not a moment: build it in local time so no time zone shifts the day.
export const toLocalDate = (isoDate: string): Date => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const toDisplayText = (value: JsonValue | null): string =>
  typeof value === "string" ? value : JSON.stringify(value);
