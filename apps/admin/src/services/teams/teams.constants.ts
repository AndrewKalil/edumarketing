export const TEAMS_TABLE = "teams";

export const TEAMS_QUERY_KEYS = {
  all: ["content", "teams"],
  list: (schoolId: string) => ["content", "teams", "list", schoolId],
};

// snake_case column names, as record_change expects.
export enum TeamField {
  Name = "name",
  GroupsText = "groups_text",
  CoachPersonId = "coach_person_id",
  CoachName = "coach_name",
  ImageMediaId = "image_media_id",
  SortOrder = "sort_order",
}
