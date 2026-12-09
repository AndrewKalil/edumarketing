import type { ReactNode } from "react";

export interface ListPageProps {
  // title is kept for backward compat but no longer rendered — breadcrumb is the title source.
  title?: string;
  count?: number;
  primaryAction?: ReactNode;
  filters?: ReactNode;
  pagination?: ReactNode;
  // "sheet": the list sits on one white rounded sheet. "plain" is the older look until every page has moved.
  variant?: "plain" | "sheet";
  // The list or table.
  children: ReactNode;
}
