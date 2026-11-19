import type { JsonValue } from "@edumarketing/domain";

import { MEDIA_VALUE_FIELDS, REFERENCE_VALUE_TABLES } from "./ChangeValue.constants";
import { ValueKind } from "./ChangeValue.types";
import { ISO_DATE_TIME_PATTERN } from "./DateTimeValue/DateTimeValue.constants";
import { ISO_DATE_PATTERN } from "./DateValue/DateValue.constants";

export const getValueKind = (value: JsonValue | null, field: string | null): ValueKind => {
  if (value === null || value === "") return ValueKind.Empty;
  if (field !== null && typeof value === "string") {
    if (MEDIA_VALUE_FIELDS.includes(field)) return ValueKind.Media;
    if (field in REFERENCE_VALUE_TABLES) return ValueKind.Reference;
  }
  if (typeof value === "boolean") return ValueKind.Boolean;
  if (typeof value === "string" && ISO_DATE_PATTERN.test(value)) return ValueKind.Date;
  if (typeof value === "string" && ISO_DATE_TIME_PATTERN.test(value)) return ValueKind.DateTime;
  return ValueKind.Text;
};

// "2025-08-11" is a calendar date, not a moment: build it in local time so no time zone shifts the day.
export const toLocalDate = (isoDate: string): Date => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const toDisplayText = (value: JsonValue | null): string =>
  typeof value === "string" ? value : JSON.stringify(value);
