import { EventCategory } from "@edumarketing/domain";

// CSS variable tokens per category so the calendar chips use brand colours.
export const CATEGORY_COLOR_VARS: Record<EventCategory, string> = {
  [EventCategory.School]: "var(--color-primary)",
  [EventCategory.Athletics]: "var(--color-accent)",
  [EventCategory.Chapel]: "var(--color-primary-deep)",
  [EventCategory.Holiday]: "var(--color-primary-tint)",
  [EventCategory.Exam]: "var(--color-danger)",
  [EventCategory.Other]: "var(--color-muted)",
};

export const CALENDAR_AGENDA_VIEW = "agenda";

export const CALENDAR_VIEW_COPY = {
  today: "Today",
  back: "Back",
  next: "Next",
  noEvents: "No events",
};
