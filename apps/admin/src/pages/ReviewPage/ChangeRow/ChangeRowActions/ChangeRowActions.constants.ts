export enum RowAction {
  Undo = "undo",
  Restore = "restore",
}

export const CHANGE_ROW_ACTION_COPY = {
  undo: "Undo this change",
  restore: "Restore to here",
  more: "More actions",
} as const;

export const CHANGE_ROW_ACTIONS_ICON_SIZE = 16;
