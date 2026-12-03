import { ChangeOp } from "@edumarketing/domain";

export const CHANGE_OP_LABELS: Record<ChangeOp, string> = {
  [ChangeOp.Create]: "Created",
  [ChangeOp.Update]: "Changed",
  [ChangeOp.Archive]: "Archived",
  [ChangeOp.Restore]: "Restored",
  [ChangeOp.Delete]: "Deleted",
};

export const CHANGE_ROW_COPY = {
  author: "You",
  select: "Include this change",
  undone: "Undone",
} as const;

export const CHANGE_ROW_ICON_SIZE = 14;

// Said under a changed school detail that list rows link to, e.g. "Also updates 2 list items: Fees (2)".
export const DETAIL_USAGE_COPY = (total: number, lists: string): string =>
  `Also updates ${total} list ${total === 1 ? "item" : "items"}: ${lists}`;

// The column the drag-and-drop reorder writes; positions in the database start at 0.
export const SORT_ORDER_FIELD = "sort_order";
export const MOVED_TO_POSITION_COPY = (position: number): string => `Moved to position ${position}`;
