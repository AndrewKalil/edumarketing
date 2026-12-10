import type { SyntheticEvent } from "react";

export interface IconFieldProps {
  name: string;
  value: string | null;
  onChange: (event: SyntheticEvent) => void;
  isReadOnly?: boolean;
  id?: string;
}
