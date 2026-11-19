export enum EventAction {
  Archive = "archive",
  Restore = "restore",
  Duplicate = "duplicate",
  Delete = "delete",
}

export const EVENT_ACTIONS_COPY = {
  menuLabel: "More actions",
  archive: "Archive",
  restore: "Restore",
  duplicate: "Duplicate",
  delete: "Delete",
  deleteDisabled: "Delete (archive it first)",
  confirmTitle: "Delete this event?",
  confirmContent: "It is removed for good when you publish your changes.",
  confirmOk: "Delete",
  confirmCancel: "Cancel",
  copySuffix: "(copy)",
};
