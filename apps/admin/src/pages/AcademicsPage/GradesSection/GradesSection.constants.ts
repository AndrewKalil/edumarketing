export const GRADE_ICON_SIZE = 16;
export const GRADE_DIALOG_MAX_WIDTH = "min(760px, calc(100vw - 16px))";
export const DESCRIPTION_LINE_BREAK = "\n";

export const GRADES_COPY = {
  title: "Grades",
  loading: "Loading grades",
  sheetTitle: "Grades by division",
  sheetDescription: "Each grade belongs to one division. The Academics page lists them in this order.",
  add: "Add grade",
  addTo: (divisionName: string) => `Add grade to ${divisionName}`,
  addFirst: "Add a grade",
  newGrade: "New grade",
  ledBy: (name: string) => `Led by ${name}`,
  noLeader: "No leader yet",
  emptyGroup: "No grades yet. Add one to show it on the Academics page.",
  noDivisionsTitle: "No divisions yet",
  noDivisionsHint: "Grades belong to a division. Add the divisions first, then their grades.",
  noDescription: "No description yet",
  needsDescription: "Needs a description",
  reorder: (title: string) => `Reorder ${title}`,
  open: (title: string) => `Edit ${title}`,
  archive: "Archive",
  archiveGrade: (title: string) => `Archive ${title}`,
};

export const GRADE_DIALOG_COPY = {
  done: "Done",
  titleLabel: "Title",
  divisionLabel: "Division",
  descriptionLabel: "Description",
  descriptionPlaceholder: "What this grade is like, in a sentence or two for the website.",
  previewLabel: "How this grade appears on the Academics page",
  previewTitle: "On the Academics page",
  showOnSiteLabel: "Show on website",
  showOnSiteHelp: "Its courses stop listing it too.",
  archive: "Archive",
  delete: "Delete",
  deleteBlocked: "Remove it from its courses first",
  deleteConfirm: "Delete this grade?",
  deleteYes: "Delete",
  deleteNo: "Keep",
};
