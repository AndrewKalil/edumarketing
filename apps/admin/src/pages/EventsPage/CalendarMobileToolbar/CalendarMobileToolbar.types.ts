import type { CalendarViewType } from "../CalendarView";

export interface CalendarMobileToolbarProps {
  calendarView: CalendarViewType;
  currentLabel: string;
  categoryFilter: string | null;
  onViewSelect: (view: CalendarViewType) => void;
  onCategorySelect: (value: string | null) => void;
}
