import { EventCategory } from "../enums";

export const EVENT_CATEGORY_LABELS: Record<EventCategory, string> = {
  [EventCategory.School]: "School",
  [EventCategory.Athletics]: "Athletics",
  [EventCategory.Chapel]: "Chapel",
  [EventCategory.Holiday]: "Holiday",
  [EventCategory.Exam]: "Exams",
  [EventCategory.Other]: "Other",
};

export const EVENT_MONTH_KEY_LENGTH = 7;
