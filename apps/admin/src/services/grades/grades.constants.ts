export const GRADES_TABLE = "grades";

export const GRADES_QUERY_KEYS = {
  all: ["content", "grades"],
  list: (schoolId: string) => ["content", "grades", "list", schoolId],
};
