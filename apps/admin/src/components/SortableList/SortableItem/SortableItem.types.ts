import type { ReactNode } from "react";

import type { SortableVariant } from "../SortableList.types";

export interface SortableItemProps {
  id: string;
  handleLabel: string;
  isDisabled: boolean;
  variant: SortableVariant;
  handleClassName?: string;
  className?: string;
  children: ReactNode;
}
