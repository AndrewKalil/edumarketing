import type { ReactNode } from "react";

export interface ListPageProps {
  title: string;
  count?: number;
  primaryAction?: ReactNode;
  filters?: ReactNode;
  pagination?: ReactNode;
  // The list or table.
  children: ReactNode;
}
