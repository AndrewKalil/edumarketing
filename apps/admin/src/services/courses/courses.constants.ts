export const COURSES_TABLE = "courses";

export const COURSES_QUERY_KEYS = {
  all: ["content", "courses"],
  list: (schoolId: string) => ["content", "courses", "list", schoolId],
};
