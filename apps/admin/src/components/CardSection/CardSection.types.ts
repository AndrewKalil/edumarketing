import type { ReactNode } from "react";

export interface CardSectionProps {
  title: string;
  description?: string;
  // Sits at the right of the header, e.g. an icon button that adds an item.
  action?: ReactNode;
  children: ReactNode;
}
