// Mirrors SQL: edit_lock_ttl_minutes() and the other engine constants (see contracts/draft-constants.json).
export const EDIT_LOCK_TTL_MINUTES = 15;
export const ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS = 30;
export const REBUILD_QUIET_PERIOD_MINUTES = 5;
export const MESSAGE_RETENTION_MONTHS = 12;
export const CONTACT_RATE_LIMIT_PER_HOUR = 5;
export const INVITE_VALID_HOURS = 24;
export const LUNCH_REPEAT_MAX_WEEKS = 26;

// RPC error message equals the code (see backend ticket 18).
export enum DraftErrorCode {
  Locked = "LOCKED",
  Forbidden = "FORBIDDEN",
  HasDependents = "HAS_DEPENDENTS",
  DependencyMissing = "DEPENDENCY_MISSING",
}

export const DEFAULT_ROW_KEY_FIELD = "id";
export const SCHOOL_ID_FIELD = "schoolId";
export const ARCHIVED_AT_FIELD = "archivedAt";

// Human names for describeChange. Unknown fields fall back to the humanised column name.
export const FIELD_LABELS: Record<string, string> = {
  motto: "motto",
  tagline: "tagline",
  athleticsName: "athletics name",
  officeHours: "office hours",
  facebookUrl: "Facebook link",
  mapEmbedUrl: "map link",
  contactTopics: "contact topics",
  bodyMd: "text",
  bioMd: "about",
  courseId: "course",
  slug: "web address",
  publishAt: "show from",
  expiresAt: "remove on",
  isPinned: "pinned",
  imageMediaId: "photo",
  categoryId: "category",
  schoolYearId: "school year",
  homeSortOrder: "place on the home page",
  takenOn: "date taken",
  linkUrl: "link",
  teamId: "team",
  documentId: "attachment",
  fileMediaId: "PDF file",
  brandPrimary: "primary colour",
  brandAccent: "accent colour",
  wordmarkLine1: "wordmark line 1",
  wordmarkLine2: "wordmark line 2",
  crestMediaId: "school logo",
  shareImageMediaId: "share image",
  startsOn: "start date",
  endsOn: "end date",
  isCurrent: "current year",
  themeText: "theme",
  themeReference: "theme reference",
  showAthleticsRequirements: "show athletics requirements",
  athleticsRequirementsMd: "athletics requirements",
  parentPortalUrl: "parent portal address",
  teacherPortalUrl: "teacher portal address",
  heroMediaId: "background photo",
  altText: "alt text",
  isDecorative: "decorative flag",
  focalPoint: "focal point",
  sortOrder: "order",
  startsAt: "starts",
  endsAt: "ends",
  isAllDay: "all-day",
  isHidden: "hidden from the website",
  descriptionMd: "description",
  midtermNote: "mid-term note",
  weekStart: "week",
  notesMd: "notes for parents",
  isNoLunch: "no lunch",
  isSpecial: "special",
  dietaryTags: "dietary tags",
  dayId: "day",
  kind: "kind",
  price: "price",
};

export const DEFAULT_ITEM_LABEL = "item";
export const EMPTY_VALUE_LABEL = "empty";
