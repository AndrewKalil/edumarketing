import { STALE_DRAFT_DAYS, SchoolRoutePath } from "~constants";

export enum NeedsAttentionKey {
  SubmittedDrafts = "submitted-drafts",
  StaleDrafts = "stale-drafts",
  LunchNextWeek = "lunch-next-week",
  IncompleteDocuments = "incomplete-documents",
  StudentsConsent = "students-consent",
  UnreadMessages = "unread-messages",
  Storage = "storage",
  YearRollover = "year-rollover",
}

export const NEEDS_ATTENTION_MAX = 5;
export const STORAGE_WARNING_RATIO = 0.8;
export const PERCENT_FACTOR = 100;

// Monday = 1 … Sunday = 7. From Thursday on, next week's lunch menu is expected.
export const LUNCH_REMINDER_FIRST_WEEKDAY = 4;

// getLunchDayDate(thisMonday, 8) is the Monday of the following week.
export const NEXT_WEEK_FIRST_WEEKDAY = 8;

export const WEEKDAY_NUMBERS: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

export const SCHOOL_DATE_LOCALE = "en-CA";
export const SCHOOL_WEEKDAY_LOCALE = "en-US";

// Order here is the display order and the tie-break when the list is capped.
export const NEEDS_ATTENTION_ORDER: NeedsAttentionKey[] = [
  NeedsAttentionKey.SubmittedDrafts,
  NeedsAttentionKey.StaleDrafts,
  NeedsAttentionKey.LunchNextWeek,
  NeedsAttentionKey.IncompleteDocuments,
  NeedsAttentionKey.StudentsConsent,
  NeedsAttentionKey.UnreadMessages,
  NeedsAttentionKey.Storage,
  NeedsAttentionKey.YearRollover,
];

export const NEEDS_ATTENTION_LABELS: Record<NeedsAttentionKey, string> = {
  [NeedsAttentionKey.SubmittedDrafts]: "Drafts waiting for approval",
  [NeedsAttentionKey.StaleDrafts]: `Drafts older than ${STALE_DRAFT_DAYS} days`,
  [NeedsAttentionKey.LunchNextWeek]: "Next week's lunch menu is not posted",
  [NeedsAttentionKey.IncompleteDocuments]: "Documents that need details",
  [NeedsAttentionKey.StudentsConsent]: "Students needing consent",
  [NeedsAttentionKey.UnreadMessages]: "Unread messages",
  [NeedsAttentionKey.Storage]: "Storage is almost full",
  [NeedsAttentionKey.YearRollover]: "School year rollover is due",
};

export const NEEDS_ATTENTION_PATHS: Record<NeedsAttentionKey, SchoolRoutePath> = {
  [NeedsAttentionKey.SubmittedDrafts]: SchoolRoutePath.Approvals,
  [NeedsAttentionKey.StaleDrafts]: SchoolRoutePath.Approvals,
  [NeedsAttentionKey.LunchNextWeek]: SchoolRoutePath.Lunch,
  [NeedsAttentionKey.IncompleteDocuments]: SchoolRoutePath.Documents,
  [NeedsAttentionKey.StudentsConsent]: SchoolRoutePath.AcademicsPeople,
  [NeedsAttentionKey.UnreadMessages]: SchoolRoutePath.Messages,
  [NeedsAttentionKey.Storage]: SchoolRoutePath.Settings,
  [NeedsAttentionKey.YearRollover]: SchoolRoutePath.Settings,
};

// Items that open a filtered view add a query string to their page.
export const NEEDS_ATTENTION_SEARCH: Partial<Record<NeedsAttentionKey, string>> = {
  [NeedsAttentionKey.StudentsConsent]: "?tab=students&consent=missing",
};

export const NEEDS_ATTENTION_TITLE = "Needs attention";
export const NEEDS_ATTENTION_EMPTY = "Nothing needs attention right now.";
