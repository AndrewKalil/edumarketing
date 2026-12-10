export const ACHIEVEMENTS_TABLE = "achievements";

export const ACHIEVEMENTS_QUERY_KEYS = {
  all: ["content", "achievements"],
  list: (schoolId: string) => ["content", "achievements", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum AchievementField {
  YearLabel = "year_label",
  Title = "title",
  Description = "description",
  ImageMediaId = "image_media_id",
  IsFeatured = "is_featured",
}
