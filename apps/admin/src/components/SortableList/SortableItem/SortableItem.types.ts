import type { ReactNode } from "react";

export interface SortableItemProps {
  id: string;
  handleLabel: string;
  isDisabled: boolean;
  children: ReactNode;
}
