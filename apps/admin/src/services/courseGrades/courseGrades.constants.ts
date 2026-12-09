export const COURSE_GRADES_TABLE = "course_grades";

export const COURSE_GRADES_QUERY_KEYS = {
  all: ["content", "course-grades"],
  list: (schoolId: string) => ["content", "course-grades", "list", schoolId],
};
