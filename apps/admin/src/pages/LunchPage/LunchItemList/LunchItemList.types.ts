import type { LunchItem } from "@edumarketing/domain";

export interface LunchItemListProps {
  items: LunchItem[];
  isCompact: boolean;
  selectedItemId: string | null;
  onSelect: (itemId: string) => void;
  onDelete: (itemId: string) => void;
  // Called with the items in their new order after a drop.
  onReorder: (items: LunchItem[]) => void;
}
