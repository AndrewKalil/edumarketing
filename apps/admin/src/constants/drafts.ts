// Review-screen query param naming the draft to look at (an admin reviewing someone else's submission).
export const REVIEW_DRAFT_QUERY_PARAM = "draft";

// Human names for the tables the draft engine can write. Each content ticket adds its own tables.
export const CHANGE_TABLE_LABELS: Record<string, string> = {
  school_profiles: "School profile",
  school_branding: "Branding",
  school_years: "School year",
  media: "Media",
  announcements: "Announcement",
  documents: "Document",
  events: "Event",
  terms: "Term",
  lunch_weeks: "Lunch menu",
  lunch_days: "Lunch day",
  lunch_items: "Lunch item",
  people: "Person",
  payment_methods: "Payment method",
  gallery_photos: "Gallery photo",
  gallery_categories: "Gallery category",
  achievements: "Achievement",
};

export const DEFAULT_TABLE_LABEL = "Item";

// Fields that hold a readable name for a newly created row, first match wins.
export const ROW_TITLE_FIELDS = ["title", "name", "full_name", "label", "week_start"] as const;

// An open or conflicted draft older than this is "stale" (dashboard item and Approvals page).
export const STALE_DRAFT_DAYS = 7;
export const MS_PER_DAY = 86_400_000;

// Longest note a person can attach when submitting or sending back.
export const DRAFT_NOTE_MAX_LENGTH = 500;
