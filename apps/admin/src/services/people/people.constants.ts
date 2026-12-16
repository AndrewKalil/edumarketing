export const PEOPLE_TABLE = "people";

export const PEOPLE_QUERY_KEYS = {
  all: ["content", "people"],
  list: (schoolId: string) => ["content", "people", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum PersonField {
  Honorific = "honorific",
  FullName = "full_name",
  IsPlural = "is_plural",
  Role = "role",
  Gender = "gender",
  DivisionId = "division_id",
  DisplayTitle = "display_title",
  ImageMediaId = "image_media_id",
  SchoolYearId = "school_year_id",
  ShowOnSite = "show_on_site",
  ConsentRecordedAt = "consent_recorded_at",
  ConsentNote = "consent_note",
  BioMd = "bio_md",
  SortOrder = "sort_order",
}
