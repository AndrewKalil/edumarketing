import { MILLISECONDS_PER_MINUTE } from "../../dates/dates.constants";
import { fromEpochDay, toEpochDay } from "../calendarExport.utils";
import { ICS_DEFAULT_DURATION_MINUTES, ICS_LINE_BREAK, ICS_MAX_LINE_OCTETS } from "./ics.constants";
import type { IcsEventOptions } from "./ics.types";

export const escapeIcsText = (text: string): string =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r\n|\r|\n/g, "\\n");

const getUtf8Length = (character: string): number => {
  const code = character.codePointAt(0) ?? 0;
  if (code < 0x80) return 1;
  if (code < 0x800) return 2;
  return code < 0x10000 ? 3 : 4;
};

// Long lines continue on the next one after a space, never inside a character.
export const foldIcsLine = (line: string): string => {
  const lines: string[] = [""];
  let length = 0;
  for (const character of line) {
    const size = getUtf8Length(character);
    if (length + size > ICS_MAX_LINE_OCTETS) {
      lines.push(" ");
      length = 1;
    }
    lines[lines.length - 1] += character;
    length += size;
  }
  return lines.join(ICS_LINE_BREAK);
};

// "20261117T150000Z"
export const toIcsInstant = (value: string | Date): string =>
  new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const toIcsDate = (isoDate: string): string => isoDate.replace(/-/g, "");

const getTimeLines = (options: IcsEventOptions): string[] => {
  const { startsAt, endsAt, isAllDay } = options.entry;
  if (isAllDay) {
    // The end date of an all-day event is the day after its last one.
    const dayAfter = fromEpochDay(toEpochDay(endsAt ?? startsAt) + 1);
    return [`DTSTART;VALUE=DATE:${toIcsDate(startsAt)}`, `DTEND;VALUE=DATE:${toIcsDate(dayAfter)}`];
  }
  const fallbackEnd = new Date(new Date(startsAt).getTime() + ICS_DEFAULT_DURATION_MINUTES * MILLISECONDS_PER_MINUTE);
  return [`DTSTART:${toIcsInstant(startsAt)}`, `DTEND:${toIcsInstant(endsAt ?? fallbackEnd)}`];
};

export const getIcsEventLines = (options: IcsEventOptions): string[] => {
  const { entry, hostname, stamp } = options;
  const { uid, title, place, description } = entry;
  return [
    "BEGIN:VEVENT",
    `UID:${uid}@${hostname}`,
    `DTSTAMP:${stamp}`,
    ...getTimeLines(options),
    `SUMMARY:${escapeIcsText(title)}`,
    ...(place ? [`LOCATION:${escapeIcsText(place)}`] : []),
    ...(description ? [`DESCRIPTION:${escapeIcsText(description)}`] : []),
    "END:VEVENT",
  ];
};
