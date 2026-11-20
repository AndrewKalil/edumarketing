import { toCalendarDate, toSchoolDateString, zonedDateToUtc } from "@edumarketing/domain";

import { EVENTS_TABLE, EventField } from "~services";
import type { AutosaveFieldChange } from "~hooks";

import type { GetAllDayChangesOptions } from "./DateTimeCard.types";

const TIMEZONE_CITY_SEPARATOR = "/";

// "America/Nassau" becomes "Nassau": the label people know their school's time by.
export const getTimezoneCity = (timezone: string): string =>
  (timezone.split(TIMEZONE_CITY_SEPARATOR).pop() ?? timezone).split("_").join(" ");

const toSchoolMidnight = (instant: string, timezone: string): string =>
  zonedDateToUtc(toCalendarDate(toSchoolDateString(instant, timezone)), timezone).toISOString();

// Turning all-day on moves the start (and the end, if set) to midnight of their school day, which is how the
// database and the public site read an all-day event. Turning it off leaves the times as they are.
export const getAllDayChanges = (options: GetAllDayChangesOptions): AutosaveFieldChange[] => {
  const { event, isAllDay, timezone } = options;
  const { id, startsAt, endsAt } = event;
  const base = { tableName: EVENTS_TABLE, rowId: id };
  const changes: AutosaveFieldChange[] = [
    { ...base, field: EventField.IsAllDay, value: isAllDay, effectiveValue: event.isAllDay },
  ];
  if (!isAllDay) return changes;
  changes.push({
    ...base,
    field: EventField.StartsAt,
    value: toSchoolMidnight(startsAt, timezone),
    effectiveValue: startsAt,
  });
  if (endsAt !== null) {
    changes.push({
      ...base,
      field: EventField.EndsAt,
      value: toSchoolMidnight(endsAt, timezone),
      effectiveValue: endsAt,
    });
  }
  return changes;
};
