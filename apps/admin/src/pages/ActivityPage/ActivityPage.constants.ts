import type { ActivityAction } from "~services";

export const ACTIVITY_PARAMS = {
  section: "section",
  person: "person",
  from: "from",
  to: "to",
} as const;

export const ACTIVITY_PUBLISH_ACTION: ActivityAction = "publish";

// The publish summary is written by the database as "Published N changes".
export const SINGLE_CHANGE_PATTERN = /\b1 changes\b/;
export const SINGLE_CHANGE_TEXT = "1 change";

export const ALL_FILTER_VALUE = "all";

export const ACTIVITY_PAGE_COPY = {
  title: "Activity",
  loading: "Loading activity",
  loadFailed: "We couldn't load the activity.",
  empty: "No activity yet.",
  emptyFiltered: "No activity matches these filters.",
  loadMore: "Load more",
  sectionLabel: "Section",
  personLabel: "Person",
  fromLabel: "From date",
  toLabel: "To date",
  allSections: "All sections",
  everyone: "Everyone",
  clearFilters: "Clear filters",
  someone: "Someone",
  system: "System",
  anItem: "an item",
} as const;

// Past-tense verbs; "unpublish" on a live row means it came back from the archive.
export const ACTIVITY_VERBS: Record<ActivityAction, string> = {
  create: "created",
  update: "updated",
  publish: "published",
  unpublish: "restored",
  archive: "archived",
  delete: "deleted",
};

// Singleton tables have no section and no row title: the sentence names the thing itself.
export const ACTIVITY_SINGLETON_LABELS: Record<string, string> = {
  school_profiles: "the school profile",
  school_branding: "the school branding",
};
