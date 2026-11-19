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

// The column the drag-and-drop reorder writes; positions in the database start at 0.
export const SORT_ORDER_FIELD = "sort_order";
export const MOVED_TO_POSITION_COPY = (position: number): string => `Moved to position ${position}`;
