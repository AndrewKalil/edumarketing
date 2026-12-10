import type { SyntheticEvent } from "react";

export interface SwatchFieldProps {
  name: string;
  value: string | null;
  onChange: (event: SyntheticEvent) => void;
  isReadOnly?: boolean;
  id?: string;
}
