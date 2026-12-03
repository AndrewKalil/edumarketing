import type { AutosaveFieldBaseProps, DetailContext } from "../fields.types";

export interface MarkdownFieldProps extends AutosaveFieldBaseProps {
  effectiveValue: string | null;
  placeholder?: string;
  // Only list rows pass it.
  detailContext?: DetailContext;
  rows?: number;
}
