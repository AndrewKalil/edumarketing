import type { JsonValue } from "@edumarketing/domain";

import type { AutosaveMode } from "./useAutosaveField.constants";

export interface UseAutosaveFieldOptions<TValue> {
  tableName: string;
  // Singleton tables (school_profiles, school_branding) use the school id as the row id.
  rowId: string;
  // snake_case column name, as record_change expects.
  field: string;
  // The value the screen currently shows from the overlay (live + draft + queued).
  effectiveValue: TValue;
  mode: AutosaveMode;
  // Soft validation only: format the database would reject on cast. Completeness is checked at publish.
  validate?: (value: TValue) => string | null;
  // Maps the input value to the jsonb value sent to the database. Defaults to the value itself.
  toJson?: (value: TValue) => JsonValue | null;
  // Makes the compared and sent values canonical (e.g. empty text becomes null).
  normalize?: (value: TValue) => TValue;
}

export interface AutosaveChangeEventLike<TValue> {
  target: { value: TValue };
}

export interface UseAutosaveFieldResult<TValue> {
  value: TValue;
  error: string | undefined;
  onChange: (event: AutosaveChangeEventLike<TValue>) => void;
  onBlur: () => void;
  // Save a value now, whatever the mode: for a pick that is a finished edit (a suggestion chip).
  onCommit: (value: TValue) => void;
}
