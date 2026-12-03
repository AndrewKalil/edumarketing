import { formatTime, getDaySpan, toTermName } from "@edumarketing/domain";
import type { CalendarEntry, MonthGrid } from "@edumarketing/domain";

import { PDF_COPY } from "~constants/copy/calendar";
import { getThemeTokens } from "~providers";
import { getImageUrl } from "~services";
import { formatCalendarDay } from "~utils";
import type { School, Term } from "~services";

import { CREST_PIXELS, THEME_TOKEN } from "./calendarPdf.constants";
import type { PdfColors, PdfCrest } from "./calendarPdf.types";

// A canvas turns any CSS colour the theme may use into the hex form the PDF understands.
export const getPdfColors = (school: School): PdfColors => {
  const tokens = getThemeTokens(school);
  const canvas = document.createElement("canvas").getContext("2d");
  const toHex = (value: string): string => {
    if (!canvas) return value;
    canvas.fillStyle = value;
    return String(canvas.fillStyle);
  };
  return {
    primary: toHex(tokens[THEME_TOKEN.primary]),
    ink: toHex(tokens[THEME_TOKEN.ink]),
    muted: toHex(tokens[THEME_TOKEN.muted]),
    line: toHex(tokens[THEME_TOKEN.line]),
    tint: toHex(tokens[THEME_TOKEN.tint]),
  };
};

const loadImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${url}`));
    image.src = url;
  });

// The calendar is still worth printing without a crest, so any failure here gives none.
export const loadCrest = async (path: string | null): Promise<PdfCrest | null> => {
  if (!path) return null;
  try {
    const image = await loadImage(getImageUrl(path));
    const scale = CREST_PIXELS / Math.max(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return { dataUrl: canvas.toDataURL("image/png"), width: canvas.width, height: canvas.height };
  } catch {
    return null;
  }
};

// "3:00 pm Sports day" on the first day; the title alone for all-day entries and later days.
export const getEntryText = (entry: CalendarEntry, options: { date: string; timezone: string }): string => {
  const { date, timezone } = options;
  if (entry.isAllDay || getDaySpan(entry, timezone).firstDay !== date) return entry.title;
  return `${formatTime(entry.startsAt, timezone)} ${entry.title}`;
};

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

// The mid-term break is free text on a term, so it is noted on every month that term touches.
export const getMonthNotes = (terms: Term[], key: string): string[] =>
  terms
    .filter((term) => {
      const { startsOn, endsOn, midtermNote } = term;
      if (!startsOn || !endsOn || !midtermNote || midtermNote.includes("[")) return false;
      return startsOn.slice(0, key.length) <= key && endsOn.slice(0, key.length) >= key;
    })
    .map((term) => `${toTermName(term.name)} ${PDF_COPY.midterm} ${term.midtermNote}`);

export const getDisclaimer = (options: { siteUrl: string; printedOn: string; path: string }): string => {
  const address = `${options.siteUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}${options.path}`;
  return `${PDF_COPY.disclaimerStart} ${address} ${PDF_COPY.disclaimerEnd} ${PDF_COPY.printed} ${options.printedOn}.`;
};

// "sunland-calendar-2026-27.pdf"
export const getFileName = (school: School): string => {
  const year = school.schoolYearLabel?.replace(/[^0-9a-z]+/gi, "-").replace(/^-|-$/g, "");
  return `${[school.schoolSlug, PDF_COPY.documentTitle, year].filter(Boolean).join("-")}.pdf`;
};
