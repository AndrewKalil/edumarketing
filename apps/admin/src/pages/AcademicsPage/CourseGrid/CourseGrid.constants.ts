export const COURSE_GRID_ICON_SIZE = 16;
export const COURSE_GRID_TOAST_SECONDS = 6;
export const COURSE_GRID_TOAST_KEY = "course-grid-removed";

// Matches the width of the drag handle (button + gap) so header columns line up with the rows below.
export const COURSE_GRID_HANDLE_OFFSET_CLASS = "pl-7";

export enum SubjectMenuKey {
  MoveUp = "move-up",
  MoveDown = "move-down",
  Duplicate = "duplicate",
  Remove = "remove",
}

export const COURSE_GRID_COPY = {
  title: "Courses",
  description:
    "Subject areas down the side, grade bands across. List the subjects offered in each cell, separated by commas.",
  addSubject: "Add subject",
  addColumn: "Add column",
  subjectColumn: "Subject",
  subjectPlaceholder: "Subject",
  headingPlaceholder: "Grade band",
  headingLabel: "Column heading",
  subjectLabel: "Subject name",
  gridLabel: "Course grid",
  notOffered: "Not offered",
  needsConfirming: "Needs confirming",
  moveUp: "Move up",
  moveDown: "Move down",
  duplicate: "Duplicate",
  remove: "Remove",
  actionsFor: (name: string) => `Actions for ${name}`,
  reorder: (name: string) => `Reorder ${name}`,
  editCell: (subject: string, heading: string) => `Edit ${subject}, ${heading}`,
  removeColumnLabel: (heading: string) => `Remove the ${heading} column`,
  moved: (position: number, total: number) => `Moved to position ${position} of ${total}`,
  emptyAllTitle: "No courses yet",
  emptyAllHint: "Add the first column, such as a grade band, then add the subjects taught.",
  emptySubjectsTitle: "No subjects yet",
  emptySubjectsHint: "Add the subjects taught. Use the plus above.",
  wideWarning: "Wide tables scroll sideways on phones.",
  longWarning: "Long lists are harder for parents to read.",
  subjectRemoved: "Subject removed.",
  columnRemoved: "Column removed.",
  unnamedSubject: "new subject",
  unnamedColumn: "this",
  dialogTitle: (heading: string) => `Remove the ‘${heading}’ column?`,
  dialogBody: (count: number) =>
    `${count} ${count === 1 ? "subject has" : "subjects have"} text in this column. It leaves the website when you publish. You can undo until then.`,
  dialogCancel: "Cancel",
  dialogConfirm: "Remove column",
};

export const CELL_VIEW_CLASS =
  "flex min-h-[38px] w-full flex-wrap content-start gap-1 rounded-md border border-solid border-transparent bg-transparent px-2 py-1.5 text-left hover:border-[color:var(--color-line)] hover:bg-[color:var(--color-tint-hover)] disabled:cursor-default disabled:hover:border-transparent disabled:hover:bg-transparent";
export const CELL_ITEM_CLASS =
  "inline-block rounded bg-[color:var(--color-tint-1)] px-2 text-[13px] leading-[22px] text-[color:var(--color-primary-deep)]";
export const CELL_PLACEHOLDER_ITEM_CLASS =
  "inline-block rounded border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2 text-[13px] leading-5 text-[color:var(--color-warning)]";
export const CELL_NONE_CLASS = "pl-0.5 leading-[26px] text-[color:var(--color-muted)]";
