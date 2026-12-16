export const DIVISION_ICON_SIZE = 16;
export const DIVISION_INITIALS_LIMIT = 2;
export const DIVISION_ADD_ICON_SIZE = 14;
export const DIVISION_DIALOG_MAX_WIDTH = "min(860px, calc(100vw - 16px))";
// Each level of the phone list moves this far in.
export const DIVISION_LIST_INDENT_PX = 18;
export const GRADES_LINK = "../grades";
export const NO_VALUE = "";

// Where a new division goes relative to the selected one.
export enum DivisionInsertPosition {
  Above = "above",
  Before = "before",
  After = "after",
  Below = "below",
}

export enum InsertSide {
  Before = "before",
  After = "after",
}

// Which way a division moves among its siblings: earlier is left on the chart and up in the list.
export enum DivisionMoveDirection {
  Earlier = "earlier",
  Later = "later",
}

export enum DivisionMenuAction {
  AddAbove = "add-above",
  AddBeside = "add-beside",
  AddUnder = "add-under",
  Edit = "edit",
}

export const DIVISIONS_COPY = {
  title: "Divisions",
  loading: "Loading divisions",
  sheetTitle: "Leadership chart",
  sheetDescription: "How the school is led. The About page lists it in this order.",
  hint: "Click a division to edit it. Hover over it to add a division above, beside or under it.",
  needsLeader: "Needs a leader",
  newDivision: "New division",
  ledBy: (name: string) => `Led by ${name}`,
  hidden: "Hidden",
  addTopLevel: "Add a division",
  emptyTitle: "No divisions yet",
  emptyHint: "Add the first division, such as the whole school. Use the plus above.",
  moreActions: (name: string) => `More actions for ${name}`,
  menuAddAbove: "Add above",
  menuAddBeside: "Add beside",
  menuAddUnder: "Add under",
  menuEdit: "Edit",
  noLeader: "No leader",
};

export const DIVISION_ADD_BUTTONS = [
  { position: DivisionInsertPosition.Above, label: (name: string) => `Add a division above ${name}`, isPrimary: false },
  { position: DivisionInsertPosition.Before, label: (name: string) => `Add a division before ${name}`, isPrimary: false },
  { position: DivisionInsertPosition.After, label: (name: string) => `Add a division after ${name}`, isPrimary: false },
  { position: DivisionInsertPosition.Below, label: (name: string) => `Add a division under ${name}`, isPrimary: true },
];

export const DIVISION_MENU_POSITIONS: Partial<Record<DivisionMenuAction, DivisionInsertPosition>> = {
  [DivisionMenuAction.AddAbove]: DivisionInsertPosition.Above,
  [DivisionMenuAction.AddBeside]: DivisionInsertPosition.After,
  [DivisionMenuAction.AddUnder]: DivisionInsertPosition.Below,
};

export const DIVISION_DIALOG_COPY = {
  nameLabel: "Division name",
  parentLabel: "Sits under",
  parentNone: "Nothing (top of the chart)",
  leaderTitleLabel: "Leader's title",
  leaderTitlePlaceholder: "Principal",
  leaderLabel: "Leader",
  noLeader: "No leader",
  alsoLeads: (names: string[]) => `Also leads ${names.join(", ")}.`,
  descriptionLabel: "Description",
  descriptionPlaceholder: "What this division is, in a sentence or two for the website.",
  gradesLabel: "Grades",
  gradesNone: "No grades yet",
  gradesThroughSubdivisions: (label: string) => `${label}, through its subdivisions`,
  gradesLink: "Open Grades",
  previewLabel: "Photo for this division",
  previewTitle: "Photo for this division",
  noPhotoHint: "Shown next to this division on the Academics page.",
  removePhoto: "Remove photo",
  showOnSiteLabel: "Show on website",
  showOnSiteHelp: "Its subdivisions and grades are hidden too.",
  moveEarlier: "Move left",
  moveLater: "Move right",
  archive: "Archive",
  delete: "Delete",
  removeBlocked: "Move or archive its subdivisions and grades first",
  deleteConfirm: "Delete this division?",
  deleteYes: "Delete",
  deleteNo: "Keep",
};
