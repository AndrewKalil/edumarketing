export const ACTIVITY_TABLE = "activity_log";
export const ACTIVITY_PROFILES_TABLE = "profiles";
export const ACTIVITY_MEMBERS_TABLE = "school_members";

export const ACTIVITY_PAGE_SIZE = 25;

export const ACTIVITY_QUERY_KEYS = {
  all: ["activity"],
  recent: (schoolId: string) => ["activity", "recent", schoolId],
  feed: (schoolId: string | undefined, filterKey: string) => ["activity", "feed", schoolId, filterKey],
  people: (schoolId: string | undefined) => ["activity", "people", schoolId],
};

// The column that names a row, per live table. Tables not listed (fees, history, timetable slots...) fall back to
// "an item" in the sentence. Mirrors the tables that call apply_content_policies in the backend migrations.
export const ACTIVITY_TITLE_COLUMNS = {
  announcements: "title",
  events: "title",
  terms: "name",
  documents: "name",
  lunch_weeks: "title",
  uniform_groups: "label",
  people: "full_name",
  teams: "name",
  honours: "title",
  achievements: "title",
  admission_steps: "title",
  admission_dates: "label",
  required_documents: "label",
  timetable_schedules: "heading",
  about_reasons: "title",
  principles: "title",
  payment_methods: "title",
  school_years: "label",
  gallery_photos: "title",
  gallery_categories: "name",
} as const;
