export const ACTIVITY_TABLE = "activity_log";

export const ACTIVITY_QUERY_KEYS = {
  all: ["activity"],
  recent: (schoolId: string) => ["activity", "recent", schoolId],
};
