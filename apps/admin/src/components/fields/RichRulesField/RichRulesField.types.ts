import type { AutosaveFieldBaseProps } from "../fields.types";

export interface RichRulesFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
}

export interface UseRichRulesEditorOptions {
  // What the field shows now (the autosave hook's local value). Markdown.
  value: string | null;
  // The value from the draft overlay; what a no-op edit must leave untouched.
  effectiveValue: string | null;
  isReadOnly: boolean;
  placeholder?: string;
  onChange: (event: { target: { value: string | null } }) => void;
  onBlur: () => void;
}

export interface RichRulesEditorState {
  isBold: boolean;
  isItalic: boolean;
  isBulletList: boolean;
  isOrderedList: boolean;
  isLink: boolean;
  isSelectionEmpty: boolean;
}
