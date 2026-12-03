import type { CalendarEntry } from "../calendarExport.types";

export interface BuildIcsCalendarOptions {
  name: string;
  // Makes the entry ids unique to this school's site.
  hostname: string;
  timezone: string;
  entries: CalendarEntry[];
  now: Date;
}

export interface IcsEventOptions {
  entry: CalendarEntry;
  hostname: string;
  stamp: string;
}
