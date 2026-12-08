export const DIVISIONS_TABLE = "divisions";

export const DIVISIONS_QUERY_KEYS = {
  all: ["content", "divisions"],
  list: (schoolId: string) => ["content", "divisions", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum DivisionField {
  ParentId = "parent_id",
  Name = "name",
  LeaderTitle = "leader_title",
  LeaderPersonId = "leader_person_id",
  ImageMediaId = "image_media_id",
  Description = "description",
  ShowOnSite = "show_on_site",
  SortOrder = "sort_order",
}
