import type { ReactNode } from "react";

export interface SortableListItem {
  id: string;
}

export interface SortableListProps<TItem extends SortableListItem> {
  items: TItem[];
  // The content of one row. The drag handle is added by the list.
  renderItem: (item: TItem) => ReactNode;
  // Accessible name of the item's drag handle, e.g. "Reorder First term".
  getHandleLabel: (item: TItem) => string;
  // Called with the whole list in its new order after a drop.
  onReorder: (items: TItem[]) => void;
  isDisabled?: boolean;
}
