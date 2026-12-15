import { CalendarEntryKind, buildCalendarEntries, buildMonthGrids, getYearRange, toSchoolDateString } from "@edumarketing/domain";
import type { CalendarYearContext, MonthDay } from "@edumarketing/domain";

import { getEntryText, getMonthNotes } from "../CalendarPage";
import { MONTH_KEY_LENGTH, SHORT_MONTH_LENGTH, WEEKDAYS } from "./CalendarYearPage.constants";
import type { CalendarData } from "../CalendarPage";
import type { YearDay, YearMonth } from "./CalendarYearPage.types";

// The same entries and grids as the printable PDF, so the two always agree.
export const getYearView = (data: CalendarData | undefined, context: CalendarYearContext): YearMonth[] => {
  const { timezone, now } = context;
  const terms = data?.terms ?? [];
  const entries = buildCalendarEntries({ terms, events: data?.events ?? [], context });
  const grids = buildMonthGrids({ entries, range: getYearRange(context), timezone });
  const today = toSchoolDateString(now, timezone);

  const toYearDay = (day: MonthDay, weekdayIndex: number): YearDay => {
    const { date } = day;
    return {
      date,
      dayNumber: date ? String(Number(date.slice(MONTH_KEY_LENGTH + 1))) : "",
      weekdayLabel: WEEKDAYS[weekdayIndex].short,
      isPast: date !== null && date < today,
      isToday: date === today,
      isHoliday: day.entries.some((entry) => entry.kind === CalendarEntryKind.Holiday),
      entries: day.entries.map((entry) => ({
        uid: entry.uid,
        kind: entry.kind,
        text: date ? getEntryText(entry, { date, timezone }) : entry.title,
      })),
    };
  };

  return grids.map((grid) => ({
    key: grid.key,
    label: grid.label,
    shortLabel: grid.label.slice(0, SHORT_MONTH_LENGTH),
    isCurrent: grid.key === today.slice(0, MONTH_KEY_LENGTH),
    notes: getMonthNotes(terms, grid.key),
    weeks: grid.weeks.map((week) => week.map(toYearDay)),
  }));
};
