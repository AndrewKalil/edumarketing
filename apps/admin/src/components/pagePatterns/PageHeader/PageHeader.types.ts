import type { ReactNode } from "react";

export interface PageHeaderProps {
  title: string;
  // Shown next to the title, e.g. the number of rows in a list.
  count?: number;
  // Shown after the title, e.g. a status badge.
  badge?: ReactNode;
  description?: ReactNode;
  // Right-aligned, e.g. the primary "Add" button.
  actions?: ReactNode;
}
