import type { View } from "react-big-calendar";

import type { EventEntry } from "~hooks";

export type CalendarViewType = View | "year";

export interface CalendarRbcEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  resource: EventEntry;
}

export interface CalendarSlotInfo {
  start: Date;
  end: Date;
  isAllDay: boolean;
}

export interface CalendarViewProps {
  view: Exclude<CalendarViewType, "year">;
  date: Date;
  entries: EventEntry[];
  timezone: string;
  onViewChange: (view: Exclude<CalendarViewType, "year">) => void;
  onNavigate: (date: Date) => void;
  onSelectSlot: (slot: CalendarSlotInfo) => void;
  onSelectEvent: (entry: EventEntry) => void;
}
