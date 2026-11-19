// Month and weekday names come from en-US so "Sept" never replaces "Sep" (the design fixes the short forms).
export const NAME_LOCALE = "en-US";

export const MONTH_NAMES_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const MONTH_NAMES_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
export const WEEKDAY_NAMES_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const WEEKDAY_NAMES_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MILLISECONDS_PER_SECOND = 1000;
export const MILLISECONDS_PER_MINUTE = 60 * MILLISECONDS_PER_SECOND;
export const MILLISECONDS_PER_HOUR = 60 * MILLISECONDS_PER_MINUTE;
export const MILLISECONDS_PER_DAY = 24 * MILLISECONDS_PER_HOUR;
export const DAYS_PER_WEEK = 7;
export const MONDAY_INDEX = 1;

export const SCHOOL_YEAR_START_MONTH = 8;
export const SCHOOL_YEAR_LABEL_SEPARATOR = "–";
export const YEAR_SUFFIX_DIVISOR = 100;
export const YEAR_SUFFIX_LENGTH = 2;

export const CALENDAR_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
export const NOON_HOUR = 12;
export const RELATIVE_JUST_NOW_LABEL = "just now";
