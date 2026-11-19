export const TERM_YEAR_PARAM = "year";
export const UNDO_TOAST_SECONDS = 6;
export const UNDO_TOAST_KEY = "term-removed";

export const TERMS_PAGE_COPY = {
  title: "Term dates",
  description: "Shown on the Calendar page. Leave dates blank until the school confirms them.",
  loading: "Loading term dates",
  yearLabel: "School year",
  noYears: "There are no school years yet. A school year has to exist before you can add term dates.",
  addTerm: "Add a term",
  copyFrom: "Copy from",
  emptyYear: (label: string) => `No term dates for ${label} yet`,
  untitled: "Untitled term",
  removeLabel: (name: string) => `Remove ${name}`,
  reorderLabel: (name: string) => `Reorder ${name}`,
  removed: "Term removed.",
  undo: "Undo",
  stillSaving: "Still saving. Try again in a moment.",
  undoFailed: "That change could not be undone.",
};

export const TERM_ROW_COPY = {
  nameLabel: "Term",
  startsLabel: "Begins",
  endsLabel: "Ends",
  midtermLabel: "Mid-term note",
  midtermPlaceholder: "For example 26–30 Oct",
  endBeforeStart: "The end can't be before the start.",
  overlapsWith: (names: string) => `These dates overlap with ${names}.`,
};

// DraftChange.draftId of a change that is still in the save queue and has no server id yet.
export const QUEUED_DRAFT_ID = "queued";
