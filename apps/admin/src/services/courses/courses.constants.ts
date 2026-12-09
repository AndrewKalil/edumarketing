export const COURSES_TABLE = "courses";

export const COURSES_QUERY_KEYS = {
  all: ["content", "courses"],
  list: (schoolId: string) => ["content", "courses", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum CourseField {
  CategoryId = "category_id",
  Name = "name",
  Slug = "slug",
  Description = "description",
  ImageMediaId = "image_media_id",
  ShowOnSite = "show_on_site",
  SortOrder = "sort_order",
}
