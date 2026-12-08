export const SCHOOL_YEARS_TABLE = "school_years";

export const SCHOOL_YEARS_QUERY_KEYS = {
  all: ["content", "schoolYears"],
  list: (schoolId: string) => ["content", "schoolYears", "list", schoolId],
};

export enum SchoolYearField {
  IsCurrent = "is_current",
  ThemeText = "theme_text",
  ThemeReference = "theme_reference",
  HeroMediaId = "hero_media_id",
}
