export const DOCUMENT_ACTIONS_COPY = {
  archive: "Archive",
  restore: "Restore",
  duplicate: "Duplicate",
  delete: "Delete",
  deleteDisabled: "Delete (archive it first)",
  archiveTitle: "Archive this document?",
  archiveOk: "Archive",
  deleteTitle: "Delete this document?",
  deleteContent: "It is removed for good when you publish your changes.",
  deleteOk: "Delete",
  cancel: "Cancel",
  copySuffix: "(copy)",
  usedBy: (count: number, titles: string) =>
    `Used by ${count} ${count === 1 ? "announcement" : "announcements"}: ${titles}. They will stop showing this document once you publish.`,
};
