export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

export interface ZonedDateTimeInput extends CalendarDate {
  hour: number;
  minute: number;
}

export interface DateRangeInput {
  startsAt: string | Date;
  endsAt?: string | Date | null;
  isAllDay?: boolean;
}

export interface FormatRelativeOptions {
  now: Date;
  timezone: string;
}

export interface LocalDateTimeParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: string;
  dayPeriod: string;
}

export class InvalidCalendarDateError extends Error {
  constructor(input: string) {
    super(`Invalid calendar date: ${input}`);
    this.name = "InvalidCalendarDateError";
  }
}
