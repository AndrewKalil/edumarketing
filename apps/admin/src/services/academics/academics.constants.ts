export const TIMETABLE_SLOTS_TABLE = "timetable_slots";
export const TIMETABLE_SCHEDULES_TABLE = "timetable_schedules";

export const ACADEMICS_QUERY_KEYS = {
  all: ["content", "academics"],
  slots: (schoolId: string) => ["content", "academics", "slots", schoolId],
  schedules: (schoolId: string) => ["content", "academics", "schedules", schoolId],
};

// snake_case column names, as record_change expects.
export enum TimetableScheduleField {
  Heading = "heading",
  SortOrder = "sort_order",
}

export enum TimetableSlotField {
  TimeText = "time_text",
  Activity = "activity",
  SortOrder = "sort_order",
}
