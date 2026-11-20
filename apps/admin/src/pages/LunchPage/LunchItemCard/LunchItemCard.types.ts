import type { LunchItem } from "@edumarketing/domain";

export interface LunchItemCardProps {
  item: LunchItem;
  // Phone width: photo to the left of the text, no hover delete (Delete is in the drawer).
  isCompact: boolean;
  isSelected: boolean;
  onSelect: (itemId: string) => void;
  onDelete: (itemId: string) => void;
}
