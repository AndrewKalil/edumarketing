import type { ReactNode } from "react";

import type { Band } from "~utils";

export interface SectionProps {
  children: ReactNode;
  band?: Band;
  id?: string;
  // Classes for the inner container, usually a grid.
  className?: string;
  // Follows a page head, so the top padding is small.
  isAfterHead?: boolean;
  // A short band with less padding.
  isCompact?: boolean;
}
