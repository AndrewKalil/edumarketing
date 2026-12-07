import type { ReactNode } from "react";

export interface ContactFieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}
