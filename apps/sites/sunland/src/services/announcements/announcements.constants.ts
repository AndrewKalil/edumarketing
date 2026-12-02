export const ANNOUNCEMENTS_VIEW = "announcements";

export const ANNOUNCEMENT_QUERY_KEYS = {
  all: ["announcements"],
  bySlug: (slug: string) => ["announcements", slug],
};
