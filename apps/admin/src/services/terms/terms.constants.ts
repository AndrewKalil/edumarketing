export const TERMS_TABLE = "terms";

export const TERMS_QUERY_KEYS = {
  all: ["content", "terms"],
  list: (schoolId: string) => ["content", "terms", "list", schoolId],
};

export enum TermField {
  SchoolYearId = "school_year_id",
  Name = "name",
  StartsOn = "starts_on",
  EndsOn = "ends_on",
  MidtermNote = "midterm_note",
}
