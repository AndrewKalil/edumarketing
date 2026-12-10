import { ACHIEVEMENTS_FEATURED_MAX } from "@edumarketing/domain";

export const ACHIEVEMENT_ICON_SIZE = 16;
export const ACHIEVEMENT_SEARCH_DEBOUNCE_MS = 250;
export const ACHIEVEMENT_EXCERPT_LENGTH = 90;

export const ACHIEVEMENT_PARAMS = {
  edit: "edit",
};

// The `edit` value while the dialog is open for an achievement that is not in the draft yet.
export const ACHIEVEMENT_NEW_ID = "new";

export enum AchievementStatusFilter {
  Archived = "archived",
}

export const ACHIEVEMENTS_COPY = {
  title: "Achievements",
  loading: "Loading achievements",
  description: `Drag to reorder within a year. Up to ${ACHIEVEMENTS_FEATURED_MAX} featured achievements show as highlights on the website. Athletic honours are managed under Athletics.`,
  addAchievement: "New achievement",
  searchPlaceholder: "Search achievements",
  statusChip: "Status",
  statusAll: "Live",
  statusArchived: "Archived",
  noMatches: "No achievements match.",
  untitled: "Untitled achievement",
  featured: "Featured",
  needsPhoto: "Needs a photo",
  openAchievement: (title: string) => `Open ${title}`,
  reorderAchievement: (title: string) => `Reorder ${title}`,
  archive: "Archive",
  restore: "Restore",
  archiveAchievement: (title: string) => `Archive ${title}`,
  restoreAchievement: (title: string) => `Restore ${title}`,
  yearCount: (count: number) => `${count} ${count === 1 ? "achievement" : "achievements"}`,
};

export const ACHIEVEMENTS_EMPTY_COPY = {
  title: "No achievements yet",
  hint: "Add what students have accomplished, with a year, a short description and a photo. Featured ones show as highlights on the website.",
  action: "Add the first achievement",
};
