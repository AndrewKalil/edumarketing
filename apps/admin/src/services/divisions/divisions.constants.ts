export const DIVISIONS_TABLE = "divisions";

export const DIVISIONS_QUERY_KEYS = {
  all: ["content", "divisions"],
  list: (schoolId: string) => ["content", "divisions", "list", schoolId],
};
