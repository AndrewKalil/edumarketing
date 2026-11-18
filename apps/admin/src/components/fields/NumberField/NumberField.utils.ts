import { NUMBER_FIELD_INVALID_COPY } from "./NumberField.constants";

// The input works in text (so "1." can be typed); the database gets a number.
export const numberToText = (value: number | null): string | null =>
  value === null ? null : String(value);

export const textToNumber = (value: string | null): number | null =>
  value === null ? null : Number(value);

export const validateNumberText = (value: string | null): string | null =>
  value === null || Number.isFinite(Number(value)) ? null : NUMBER_FIELD_INVALID_COPY;
