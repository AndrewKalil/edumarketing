import { SchoolRoutePath } from "~constants";

export enum ChecklistKey {
  SchoolDetails = "school-details",
  Theme = "theme",
  TermDates = "term-dates",
  Staff = "staff",
  Lunch = "lunch",
  BookLists = "book-lists",
  Team = "team",
}

export const CHECKLIST_ORDER: ChecklistKey[] = [
  ChecklistKey.SchoolDetails,
  ChecklistKey.Theme,
  ChecklistKey.TermDates,
  ChecklistKey.Staff,
  ChecklistKey.Lunch,
  ChecklistKey.BookLists,
  ChecklistKey.Team,
];

export const CHECKLIST_LABELS: Record<ChecklistKey, string> = {
  [ChecklistKey.SchoolDetails]: "Add your school details",
  [ChecklistKey.Theme]: "Add the theme of the year",
  [ChecklistKey.TermDates]: "Add term dates",
  [ChecklistKey.Staff]: "Add your staff",
  [ChecklistKey.Lunch]: "Post this week's lunch menu",
  [ChecklistKey.BookLists]: "Upload book lists",
  [ChecklistKey.Team]: "Invite your team",
};

export const CHECKLIST_PATHS: Record<ChecklistKey, SchoolRoutePath> = {
  [ChecklistKey.SchoolDetails]: SchoolRoutePath.Settings,
  [ChecklistKey.Theme]: SchoolRoutePath.Settings,
  [ChecklistKey.TermDates]: SchoolRoutePath.TermDates,
  [ChecklistKey.Staff]: SchoolRoutePath.AcademicsPeople,
  [ChecklistKey.Lunch]: SchoolRoutePath.Lunch,
  [ChecklistKey.BookLists]: SchoolRoutePath.Documents,
  [ChecklistKey.Team]: SchoolRoutePath.Users,
};

export const CHECKLIST_COPY = {
  title: "Getting started",
  hide: "Hide checklist",
  show: "Show the getting started checklist",
  done: "Done",
  todo: "To do",
  progressLabel: "Setup progress",
};

export const CHECKLIST_STORAGE_PREFIX = "firstRunChecklistHidden";
export const CHECKLIST_HIDDEN_VALUE = "1";
export const CHECKLIST_DATE_LOCALE = "en-CA";
export const PERCENT_FACTOR = 100;
