import type { MouseEvent } from "react";
import type { CategoryIconEntry } from "@edumarketing/domain";

export interface IconCellProps {
  icon: CategoryIconEntry;
  isSelected: boolean;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}
