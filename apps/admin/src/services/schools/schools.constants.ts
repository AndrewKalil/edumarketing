export const SCHOOLS_TABLE = "schools";

export const SCHOOLS_QUERY_KEYS = {
  all: ["schools"],
  bySlug: (schoolSlug: string) => ["schools", "slug", schoolSlug],
};
