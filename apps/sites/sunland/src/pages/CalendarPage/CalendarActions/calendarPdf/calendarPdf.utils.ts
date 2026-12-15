import { formatTime, getDaySpan } from "@edumarketing/domain";
import type { CalendarEntry, MonthGrid } from "@edumarketing/domain";

import { PDF_COPY } from "~constants/copy/calendar";
import { formatCalendarDay } from "~utils";
import type { School } from "~services";

export const getListDate = (entry: CalendarEntry, timezone: string): string => {
  const { firstDay, lastDay } = getDaySpan(entry, timezone);
  const first = formatCalendarDay(firstDay);
  return firstDay === lastDay ? first : `${first} to\n${formatCalendarDay(lastDay)}`;
};

export const getListTitle = (entry: CalendarEntry, timezone: string): string => {
  const title = entry.isAllDay ? entry.title : `${formatTime(entry.startsAt, timezone)} ${entry.title}`;
  return entry.place ? `${title} (${entry.place})` : title;
};

// Every entry on the month's days, once each.
export const getMonthEntries = (grid: MonthGrid): CalendarEntry[] => {
  const entries = grid.weeks.flat().flatMap((day) => day.entries);
  return [...new Map(entries.map((entry) => [entry.uid, entry])).values()];
};

export const getDisclaimer = (options: { siteUrl: string; printedOn: string; path: string }): string => {
  const address = `${options.siteUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}${options.path}`;
  return `${PDF_COPY.disclaimerStart} ${address} ${PDF_COPY.disclaimerEnd} ${PDF_COPY.printed} ${options.printedOn}.`;
};

// "sunland-calendar-2026-27.pdf"
export const getFileName = (school: School): string => {
  const year = school.schoolYearLabel?.replace(/[^0-9a-z]+/gi, "-").replace(/^-|-$/g, "");
  return `${[school.schoolSlug, PDF_COPY.documentTitle, year].filter(Boolean).join("-")}.pdf`;
};
