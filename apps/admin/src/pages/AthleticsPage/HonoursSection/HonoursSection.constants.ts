import { HONOURS_FEATURED_MAX } from "@edumarketing/domain";

export const HONOUR_ICON_SIZE = 16;
export const HONOUR_SEARCH_DEBOUNCE_MS = 250;
export const HONOUR_EXCERPT_LENGTH = 90;

export const HONOUR_PARAMS = {
  edit: "edit",
};

// The `edit` value while the dialog is open for an honour that is not in the draft yet.
export const HONOUR_NEW_ID = "new";

export enum HonourStatusFilter {
  Archived = "archived",
}

export const HONOURS_COPY = {
  title: "Honours",
  loading: "Loading honours",
  description: `Drag to reorder within a year. Up to ${HONOURS_FEATURED_MAX} featured honours show as highlights on the website.`,
  addHonour: "New honour",
  searchPlaceholder: "Search honours",
  statusChip: "Status",
  statusAll: "Live",
  statusArchived: "Archived",
  noMatches: "No honours match.",
  untitled: "Untitled honour",
  featured: "Featured",
  needsPhoto: "Needs a photo",
  openHonour: (title: string) => `Open ${title}`,
  reorderHonour: (title: string) => `Reorder ${title}`,
  archive: "Archive",
  restore: "Restore",
  archiveHonour: (title: string) => `Archive ${title}`,
  restoreHonour: (title: string) => `Restore ${title}`,
  yearCount: (count: number) => `${count} ${count === 1 ? "honour" : "honours"}`,
};

export const HONOURS_EMPTY_COPY = {
  title: "No honours yet",
  hint: "List championships and other athletic honours, with a year, a short description and a photo. Featured ones show as highlights on the website.",
  action: "Add the first honour",
};
