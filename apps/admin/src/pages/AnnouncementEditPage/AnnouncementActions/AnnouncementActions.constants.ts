export enum AnnouncementAction {
  Archive = "archive",
  Restore = "restore",
  Duplicate = "duplicate",
  Delete = "delete",
}

export const ANNOUNCEMENT_ACTIONS_COPY = {
  menuLabel: "More actions",
  archive: "Archive",
  restore: "Restore",
  duplicate: "Duplicate",
  delete: "Delete",
  deleteDisabled: "Delete (archive it first)",
  confirmTitle: "Delete this announcement?",
  confirmContent: "It is removed for good when you publish your changes.",
  confirmOk: "Delete",
  confirmCancel: "Cancel",
  copySuffix: "(copy)",
};

export const DUPLICATE_SLUG_SUFFIX_LENGTH = 6;
