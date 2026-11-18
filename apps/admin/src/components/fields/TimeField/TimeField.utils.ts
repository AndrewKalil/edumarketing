import { TIME_FIELD_INVALID_COPY, TIME_FIELD_PATTERN } from "./TimeField.constants";

export const validateTime = (value: string | null): string | null =>
  value === null || TIME_FIELD_PATTERN.test(value) ? null : TIME_FIELD_INVALID_COPY;
