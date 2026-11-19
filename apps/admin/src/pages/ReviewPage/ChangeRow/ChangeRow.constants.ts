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
