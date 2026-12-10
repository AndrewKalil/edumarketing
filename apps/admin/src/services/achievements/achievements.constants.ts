export const ACHIEVEMENTS_TABLE = "achievements";

export const ACHIEVEMENTS_QUERY_KEYS = {
  all: ["content", "achievements"],
  list: (schoolId: string) => ["content", "achievements", "list", schoolId],
};
