import type { ReactNode } from "react";

export interface CardSectionProps {
  title: ReactNode;
  description?: string;
  // Sits at the right of the header, e.g. an icon button that adds an item.
  action?: ReactNode;
  // A quiet note under the body, e.g. a pointer to where related text is edited.
  footer?: ReactNode;
  // No side padding or corners, for a section inside a dialog that already has its own padding.
  isFlush?: boolean;
  children: ReactNode;
}
