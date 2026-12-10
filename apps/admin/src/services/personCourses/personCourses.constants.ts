export const PERSON_COURSES_TABLE = "person_courses";

export const PERSON_COURSES_QUERY_KEYS = {
  all: ["content", "person-courses"],
  list: (schoolId: string) => ["content", "person-courses", "list", schoolId],
};
