import type { CalendarMonth } from "../CalendarPage.types";

export interface EventsSectionProps {
  months: CalendarMonth[];
  hasEvents: boolean;
}
