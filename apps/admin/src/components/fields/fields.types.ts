// What a list-row field needs to offer a link to a school detail.
export interface DetailContext {
  // The other texts of the same row, e.g. its title.
  rowTexts: (string | null)[];
  // True for body-like fields, which may be offered a link while empty.
  canFillEmpty: boolean;
}

// Props every autosaved field shares: what to bind (table/row/column) and how to label it.
export interface AutosaveFieldBaseProps {
  label: string;
  tableName: string;
  // Singleton tables (school_profiles, school_branding) use the school id as the row id.
  rowId: string;
  // snake_case column name; also the input's `name`.
  field: string;
  // Unique id for the input and its label when the same column appears on many rows of one page. Defaults to `field`.
  inputId?: string;
  isReadOnly?: boolean;
  isRequired?: boolean;
}
