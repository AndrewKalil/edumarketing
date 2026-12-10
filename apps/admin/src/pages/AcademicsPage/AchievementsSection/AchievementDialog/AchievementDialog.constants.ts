export const ACHIEVEMENT_DIALOG_MAX_WIDTH = "min(640px, calc(100vw - 16px))";
export const ACHIEVEMENT_DIALOG_ICON_SIZE = 16;
export const ACHIEVEMENT_DESCRIPTION_ROWS = 4;

export const ACHIEVEMENT_DIALOG_COPY = {
  newTitle: "New achievement",
  editTitle: "Edit achievement",
  createHint: "Add a title and a year to save this achievement.",
  titleLabel: "Title",
  titlePlaceholder: "State champions, robotics",
  descriptionLabel: "Description",
  descriptionPlaceholder: "A sentence or two about what was achieved",
  photoLabel: "Photo",
  archive: "Archive",
  restore: "Restore",
  delete: "Delete",
  deleteConfirm: "Delete this achievement? It has never been published.",
  deleteYes: "Delete",
  deleteNo: "Keep",
};

export const YEAR_LABEL_FIELD_COPY = {
  label: "Year",
  placeholder: "2025–26",
  helper: "Type any label, such as 2018–19. Achievements with the same label group together.",
  required: "Enter a year.",
  suggestionsLabel: "Years in use",
};

export const FEATURED_FIELD_COPY = {
  label: "Feature on the website",
  usage: (used: number, max: number) => `${used} of ${max} used`,
  limitReached: (max: number) => `${max} of ${max} featured. Turn one off first.`,
};
