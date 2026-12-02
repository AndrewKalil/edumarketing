import type { CalendarEvent } from "../CalendarPage.types";

export interface EventRowProps {
  event: CalendarEvent;
}

export interface EventRowLabels {
  dateTime: string;
  date: string;
  time: string;
}
