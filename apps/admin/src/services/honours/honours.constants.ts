export const HONOURS_TABLE = "honours";

export const HONOURS_QUERY_KEYS = {
  all: ["content", "honours"],
  list: (schoolId: string) => ["content", "honours", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum HonourField {
  YearLabel = "year_label",
  Title = "title",
  Description = "description",
  ImageMediaId = "image_media_id",
  IsFeatured = "is_featured",
  TeamId = "team_id",
  SortOrder = "sort_order",
}
