import type { CategoryBadgeSize } from "./CategoryBadge.constants";

export interface CategoryBadgeProps {
  icon: string | null;
  colour: string | null;
  size?: CategoryBadgeSize;
}
