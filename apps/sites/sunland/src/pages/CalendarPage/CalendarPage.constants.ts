export const CALENDAR_QUERY_KEY = ["page", "calendar"];

export enum CalendarSectionId {
  Terms = "terms",
  Events = "events",
  Holidays = "holidays",
}

// Used only while the school has no current year: August to July.
export const YEAR_START_MONTH = 8;
export const YEAR_START_SUFFIX = "-08-01";
export const YEAR_END_SUFFIX = "-07-31";
