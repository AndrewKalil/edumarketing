import type { SchoolAccess, SectionKey } from "./memberships.types";

export const MEMBERSHIPS_TABLE = "school_members";

export const MEMBERSHIPS_QUERY_KEYS = {
  all: ["memberships"],
  mine: (userId: string | undefined) => ["memberships", "mine", userId],
};

// Stable reference for "no data yet" so consumers do not re-render on every read.
export const NO_SCHOOL_ACCESSES: SchoolAccess[] = [];

// Labels mirror design system §9.2. packages/domain will own these once its labels ticket lands.
export const SECTION_LABELS: Record<SectionKey, string> = {
  announcements: "Announcements",
  events: "Events",
  terms: "Term dates",
  lunch: "Lunch menus",
  documents: "Documents",
  people: "People",
  athletics: "Athletics",
  uniforms: "Uniforms",
  admissions: "Admissions",
  academics: "Academics",
  about: "About",
  gallery: "Gallery",
  pages: "School years",
};

export const ACCESS_COPY = {
  pickerTitle: "Choose a school",
  inactive: "Inactive",
  lastUsed: "Last used",
  loadFailedTitle: "We couldn't load your schools",
  retry: "Try again",
  forbiddenTitle: "You don't have access to this section",
  forbiddenBody: "Ask your school admin if you need it.",
  goToDashboard: "Go to the dashboard",
  noLongerHasAccess: (sectionLabel: string) =>
    `You no longer have access to ${sectionLabel}. Ask your school admin if this is a mistake.`,
} as const;
