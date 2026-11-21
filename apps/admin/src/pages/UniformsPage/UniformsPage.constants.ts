export const UNIFORM_NEW_LABEL = "";
export const UNIFORM_GRID_ICON_SIZE = 20;
export const UNIFORM_SMALL_ICON_SIZE = 16;
export const UNIFORM_RULES_ROWS = 6;

export const UNIFORMS_PAGE_COPY = {
  title: "Uniforms",
  description:
    "Parents see these groups on the Resources page, in this order. Every photo needs a caption and a description for screen readers.",
  loading: "Loading uniforms",
  addGroup: "Add group",
  untitledGroup: "Untitled group",
  untitledOption: "Untitled option",
  needPhoto: (count: number) => `${count} ${count === 1 ? "option needs" : "options need"} a photo`,
  emptyTitle: "No uniform groups yet",
  emptyHint:
    "The website hides the uniform section until there is at least one group. Start with a grade range, then add a photo of each option.",
  addFirstGroup: "Add first group",
};

export const UNIFORMS_STRIP_COPY = {
  supplierTitle: "Supplier note",
  supplierHint: "Shown under the uniforms on the website. It is edited with the rest of the page text.",
  supplierLink: "Edit in Page text",
  guideTitle: "Full uniform guide",
  guideNone: "No uniform guide uploaded yet.",
  guideLink: "Change in Documents",
};

export const UNIFORM_GROUP_CARD_COPY = {
  optionCount: (count: number) => `${count} ${count === 1 ? "option" : "options"}`,
  labelLabel: "Group name",
  rulesLabel: "Rules",
  rulesHint: "Markdown. Shown beside the photos on the website.",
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
  noDescription: "No description yet",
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
  done: "Done",
};
