import type { ReactNode } from "react";

export interface SettingsPageProps {
  // title is kept for backward compat but no longer rendered — breadcrumb is the title source.
  title?: string;
  description?: ReactNode;
  // Grouped cards.
  children: ReactNode;
}
