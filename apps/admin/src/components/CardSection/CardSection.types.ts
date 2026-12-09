import type { ReactNode } from "react";

export type CardSectionVariant = "card" | "sheet";

export interface CardSectionProps {
  title: ReactNode;
  description?: string;
  // Sits at the right of the header, e.g. an icon button that adds an item.
  action?: ReactNode;
  // A quiet note under the body, e.g. a pointer to where related text is edited.
  footer?: ReactNode;
  // "sheet" is the cleaner borderless look (ticket 88); "card" is the older bordered one.
  variant?: CardSectionVariant;
  children: ReactNode;
}
