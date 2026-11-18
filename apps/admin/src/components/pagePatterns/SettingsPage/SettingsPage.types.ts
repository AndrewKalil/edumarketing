import type { ReactNode } from "react";

export interface SettingsPageProps {
  title: string;
  description?: ReactNode;
  // Grouped cards.
  children: ReactNode;
}
