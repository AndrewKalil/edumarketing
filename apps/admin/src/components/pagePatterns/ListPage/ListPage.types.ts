import type { ReactNode } from "react";

export interface ListPageProps {
  // title is kept for backward compat but no longer rendered — breadcrumb is the title source.
  title?: string;
  count?: number;
  primaryAction?: ReactNode;
  filters?: ReactNode;
  pagination?: ReactNode;
  // The list or table.
  children: ReactNode;
}
