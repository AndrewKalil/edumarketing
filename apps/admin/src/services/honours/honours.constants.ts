export const HONOURS_TABLE = "honours";

export const HONOURS_QUERY_KEYS = {
  all: ["content", "honours"],
  list: (schoolId: string) => ["content", "honours", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum HonourField {
  YearLabel = "year_label",
  Title = "title",
  TeamId = "team_id",
  SortOrder = "sort_order",
}
