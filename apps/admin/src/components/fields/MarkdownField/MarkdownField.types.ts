import type { AutosaveFieldBaseProps } from "../fields.types";

export interface MarkdownFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  rows?: number;
}
