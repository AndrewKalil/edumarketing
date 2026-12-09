export const GRADES_TABLE = "grades";

export const GRADES_QUERY_KEYS = {
  all: ["content", "grades"],
  list: (schoolId: string) => ["content", "grades", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum GradeField {
  DivisionId = "division_id",
  Title = "title",
  Description = "description",
  ImageMediaId = "image_media_id",
  ShowOnSite = "show_on_site",
  SortOrder = "sort_order",
}
