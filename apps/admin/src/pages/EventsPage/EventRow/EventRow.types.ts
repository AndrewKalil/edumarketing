import type { EventEntry } from "~hooks";

export interface EventRowProps {
  entry: EventEntry;
  timezone: string;
}

export interface GetEventTimeLabelOptions {
  startsAt: string;
  endsAt: string | null;
  isAllDay: boolean;
  timezone: string;
}
