import { DATE_FIELD_INVALID_COPY, DATE_FIELD_PATTERN } from "./DateField.constants";

// A date the database would reject on cast. Whether a date is required is checked at publish.
export const validateDate = (value: string | null): string | null =>
  value === null || (DATE_FIELD_PATTERN.test(value) && !Number.isNaN(Date.parse(value)))
    ? null
    : DATE_FIELD_INVALID_COPY;
