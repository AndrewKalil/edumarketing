import { ICS_LINE_BREAK, ICS_PRODUCT_ID, ICS_REFRESH_DURATION } from "./ics.constants";
import { escapeIcsText, foldIcsLine, getIcsEventLines, toIcsInstant } from "./ics.utils";
import type { BuildIcsCalendarOptions } from "./ics.types";

// One standard calendar file that Apple, Google and Outlook all read.
export const buildIcsCalendar = (options: BuildIcsCalendarOptions): string => {
  const { name, hostname, timezone, entries, now } = options;
  const stamp = toIcsInstant(now);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:${ICS_PRODUCT_ID}`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(name)}`,
    `X-WR-TIMEZONE:${timezone}`,
    `REFRESH-INTERVAL;VALUE=DURATION:${ICS_REFRESH_DURATION}`,
    `X-PUBLISHED-TTL:${ICS_REFRESH_DURATION}`,
    ...entries.flatMap((entry) => getIcsEventLines({ entry, hostname, stamp })),
    "END:VCALENDAR",
  ];
  return `${lines.map(foldIcsLine).join(ICS_LINE_BREAK)}${ICS_LINE_BREAK}`;
};
