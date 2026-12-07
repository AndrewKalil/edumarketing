import type { CalendarViewType } from "../CalendarView";

export interface CalendarMobileToolbarProps {
  calendarView: CalendarViewType;
  currentLabel: string;
  categoryFilter: string;
  onViewSelect: (view: CalendarViewType) => void;
  onCategorySelect: (value: string) => void;
}
