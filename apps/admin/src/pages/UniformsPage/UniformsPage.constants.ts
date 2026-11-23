export const UNIFORM_NEW_LABEL = "";
export const UNIFORM_GRID_ICON_SIZE = 20;
export const UNIFORM_SMALL_ICON_SIZE = 16;
export const UNIFORM_RULES_ROWS = 6;
export const UNIFORM_THUMBNAIL_LIMIT = 6;

export const UNIFORMS_PAGE_COPY = {
  title: "Uniforms",
  description:
    "Parents see these groups on the Resources page, in this order. Drag a group to reorder.",
  loading: "Loading uniforms",
  addGroup: "Add uniform group",
  untitledGroup: "Untitled group",
  untitledOption: "Untitled option",
  needAttention: (count: number) => `${count} ${count === 1 ? "option needs" : "options need"} a photo or description`,
  emptyTitle: "No uniform groups yet",
  emptyHint:
    "The website hides the uniform section until there is at least one group. Start with a grade range, then add a photo of each option.",
  addFirstGroup: "Add first group",
};

export const UNIFORMS_STRIP_COPY = {
  supplierTitle: "Supplier note",
  supplierStatus: "Edited in Page text",
  supplierLink: "Edit",
  supplierLinkLabel: "Edit supplier note in Page text",
  guideTitle: "Uniform guide",
  guideNone: "No uniform guide uploaded yet",
  guideLink: "Change",
  guideLinkLabel: "Change uniform guide in Documents",
  guideUploadLink: "Upload",
  guideUploadLinkLabel: "Upload uniform guide in Documents",
};

export const UNIFORM_GROUP_CARD_COPY = {
  optionCount: (count: number) => `${count} ${count === 1 ? "option" : "options"}`,
  labelLabel: "Group name",
  namePlaceholder: "For example Grades 4 to 9",
  needsDescription: (count: number) => `${count} ${count === 1 ? "needs" : "need"} a description`,
  needsPhoto: (count: number) => `${count} ${count === 1 ? "needs" : "need"} a photo`,
  expand: (label: string) => `Open ${label}`,
  collapse: (label: string) => `Close ${label}`,
  rulesLabel: "Rules",
  rulesHint: "Shown beside the photos on the website.",
  rulesLegacyNote: "This text uses formatting the simple editor does not support.",
  archive: "Archive group",
  archiveConfirm: "Archive this group? Parents stop seeing it once you publish.",
  archiveOk: "Archive",
  cancel: "Cancel",
  reorderLabel: (label: string) => `Reorder ${label}`,
};

export const UNIFORM_OPTION_COPY = {
  addOption: (groupLabel: string) => `Add option to ${groupLabel}`,
  addOptionLabel: "Add option",
  addPhoto: "Add photo",
  decorative: "Decorative image",
  addDescription: "Add description",
  remove: "Remove option",
  removeConfirm: "Remove this option?",
  removeOk: "Remove",
  cancel: "Cancel",
  reorderLabel: (caption: string) => `Reorder ${caption}`,
  edit: (caption: string) => `Edit ${caption}`,
};

export const UNIFORM_OPTION_DIALOG_COPY = {
  title: "Edit option",
  captionLabel: "Caption",
  captionPlaceholder: "For example Girls, daily wear",
  imageLabel: "Photo",
  descriptionHint: "Describe the photo for people who cannot see it.",
  done: "Done",
};
