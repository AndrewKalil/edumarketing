import type { ReactNode } from "react";

export interface SortableListItem {
  id: string;
}

// Bordered rows sit in a bordered box; plain rows draw nothing around the content (it brings its own card);
// row rows touch each other with the handle centred, for a sheet list that draws its own row lines.
export type SortableVariant = "bordered" | "plain" | "row";

export interface SortableListProps<TItem extends SortableListItem> {
  items: TItem[];
  // The content of one row. The drag handle is added by the list.
  renderItem: (item: TItem) => ReactNode;
  // Accessible name of the item's drag handle, e.g. "Reorder First term".
  getHandleLabel: (item: TItem) => string;
  // Called with the whole list in its new order after a drop.
  onReorder: (items: TItem[]) => void;
  isDisabled?: boolean;
  variant?: SortableVariant;
  // Extra classes for each drag handle, e.g. a top margin that lines it up with a row's first input.
  handleClassName?: string;
  // Extra classes for each row, e.g. a hover style that also reveals the handle.
  itemClassName?: string;
  // Optional: a drag started, and it ended (dropped or cancelled). Lets a row shrink while it is being moved.
  onDragStart?: () => void;
  onDragStop?: () => void;
}
