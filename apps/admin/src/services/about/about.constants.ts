export const ABOUT_REASONS_TABLE = "about_reasons";
export const HISTORY_ITEMS_TABLE = "history_items";
export const PRINCIPLES_TABLE = "principles";

export const ABOUT_QUERY_KEYS = {
  all: ["content", "about"],
  reasons: (schoolId: string) => ["content", "about", "reasons", schoolId],
  history: (schoolId: string) => ["content", "about", "history", schoolId],
  principles: (schoolId: string) => ["content", "about", "principles", schoolId],
};

// snake_case column names, as record_change expects.
export enum ReasonField {
  Title = "title",
  BodyMd = "body_md",
  SortOrder = "sort_order",
}

export enum HistoryItemField {
  YearLabel = "year_label",
  BodyMd = "body_md",
  SortOrder = "sort_order",
}

export enum PrincipleField {
  Title = "title",
  BodyMd = "body_md",
  SortOrder = "sort_order",
}
