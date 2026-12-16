export const REMEMBERED_SCHOOL_STORAGE_KEY = "edumarketing.admin.lastSchool";
export const THEME_TOKENS_STORAGE_KEY_PREFIX = "edumarketing.admin.themeTokens";
export const SAVE_QUEUE_STORAGE_KEY_PREFIX = "edumarketing.admin.saveQueue";

// Storage meter levels (design 12.4). Percent of the school's limit.
export const STORAGE_WARNING_PERCENT = 80;
export const STORAGE_DANGER_PERCENT = 95;

export enum StorageLevel {
  Normal = "normal",
  Warning = "warning",
  Danger = "danger",
}

export const STORAGE_FULL_COPY =
  "Your school photo and file storage is full. Remove files you no longer need, then try again.";
