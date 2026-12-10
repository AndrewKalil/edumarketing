export const COURSE_CATEGORIES_TABLE = "course_categories";

export const COURSE_CATEGORIES_QUERY_KEYS = {
  all: ["content", "course-categories"],
  list: (schoolId: string) => ["content", "course-categories", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum CourseCategoryField {
  Name = "name",
  Icon = "icon",
  Colour = "colour",
  SortOrder = "sort_order",
}
