import type { ReactNode } from "react";

export interface ListPageProps {
  // title is kept for backward compat but no longer rendered — breadcrumb is the title source.
  title?: string;
  count?: number;
  primaryAction?: ReactNode;
  filters?: ReactNode;
  pagination?: ReactNode;
  // "sheet" (default): the list sits on one white rounded sheet. "bare": no sheet, for pages whose rows are
  // already their own surfaces (the Documents cards).
  variant?: "sheet" | "bare";
  // The list or table.
  children: ReactNode;
}
