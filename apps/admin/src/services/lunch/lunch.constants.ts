export const LUNCH_WEEKS_TABLE = "lunch_weeks";
export const LUNCH_DAYS_TABLE = "lunch_days";
export const LUNCH_ITEMS_TABLE = "lunch_items";

export const LUNCH_QUERY_KEYS = {
  all: ["content", "lunch"],
  weeks: (schoolId: string) => ["content", "lunch", "weeks", schoolId],
  days: (schoolId: string) => ["content", "lunch", "days", schoolId],
  items: (schoolId: string) => ["content", "lunch", "items", schoolId],
};

export enum LunchWeekField {
  WeekStart = "week_start",
  Title = "title",
  NotesMd = "notes_md",
  CopiedFromWeekId = "copied_from_week_id",
}

export enum LunchDayField {
  WeekId = "week_id",
  Weekday = "weekday",
  IsNoLunch = "is_no_lunch",
  Note = "note",
}

export enum LunchItemField {
  DayId = "day_id",
  Name = "name",
  Description = "description",
  Kind = "kind",
  IsSpecial = "is_special",
  Price = "price",
  DietaryTags = "dietary_tags",
  ImageMediaId = "image_media_id",
  SortOrder = "sort_order",
}

export enum LunchRpc {
  CopyWeek = "copy_lunch_week_to_draft",
  RepeatWeek = "repeat_lunch_week_to_draft",
}
