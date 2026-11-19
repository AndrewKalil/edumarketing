import type { ReactNode } from "react";

export interface BoardPageProps {
  // title is kept for backward compat but no longer rendered — breadcrumb is the title source.
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  // The editable structured layout (a lunch week, a people grid).
  children: ReactNode;
}
