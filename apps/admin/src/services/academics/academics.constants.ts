export const COURSE_LEVELS_TABLE = "course_levels";
export const COURSE_SUBJECTS_TABLE = "course_subjects";
export const COURSE_CELLS_TABLE = "course_cells";
export const TIMETABLE_SLOTS_TABLE = "timetable_slots";
export const TIMETABLE_SCHEDULES_TABLE = "timetable_schedules";

export const ACADEMICS_QUERY_KEYS = {
  all: ["content", "academics"],
  levels: (schoolId: string) => ["content", "academics", "levels", schoolId],
  subjects: (schoolId: string) => ["content", "academics", "subjects", schoolId],
  cells: (schoolId: string) => ["content", "academics", "cells", schoolId],
  slots: (schoolId: string) => ["content", "academics", "slots", schoolId],
  schedules: (schoolId: string) => ["content", "academics", "schedules", schoolId],
};

// snake_case column names, as record_change expects.
export enum CourseLevelField {
  Heading = "heading",
  SortOrder = "sort_order",
}

export enum CourseSubjectField {
  Name = "name",
  SortOrder = "sort_order",
}

export enum CourseCellField {
  Text = "text",
}

export enum TimetableScheduleField {
  Heading = "heading",
  SortOrder = "sort_order",
}

export enum TimetableSlotField {
  TimeText = "time_text",
  Activity = "activity",
  SortOrder = "sort_order",
}
