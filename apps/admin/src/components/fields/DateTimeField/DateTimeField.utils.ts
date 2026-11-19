import { getZonedDateTimeParts, toCalendarDate, toSchoolDateString, zonedDateTimeToUtc, zonedDateToUtc } from "@edumarketing/domain";

// The picker shows the wall-clock numbers of the browser's zone. To show the school's wall clock instead, hand it a
// browser-local instant that carries the school's numbers, and convert back on the way out.
export const toPickerValue = (value: string | null, timezone: string): string | null => {
  if (value === null) return null;
  const { year, month, day, hour, minute } = getZonedDateTimeParts(value, timezone);
  return new Date(year, month - 1, day, hour, minute).toISOString();
};

export const fromPickerValue = (pickerValue: string | null, timezone: string): string | null => {
  if (pickerValue === null) return null;
  const picked = new Date(pickerValue);
  return zonedDateTimeToUtc(
    {
      year: picked.getFullYear(),
      month: picked.getMonth() + 1,
      day: picked.getDate(),
      hour: picked.getHours(),
      minute: picked.getMinutes(),
    },
    timezone,
  ).toISOString();
};

// All-day values: the school's calendar day of the stored instant, and midnight of a picked day back to UTC.
export const toDayValue = (value: string | null, timezone: string): string | null =>
  value === null ? null : toSchoolDateString(value, timezone);

export const fromDayValue = (day: string | null, timezone: string): string | null =>
  day === null ? null : zonedDateToUtc(toCalendarDate(day), timezone).toISOString();
