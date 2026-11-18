import type { ReactNode } from "react";

export interface AuthCardProps {
  children: ReactNode;
  schoolName?: string;
  crestUrl?: string;
  subtitle?: string;
}
