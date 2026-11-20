import type { CalendarViewType } from "../CalendarView";

export interface CalendarTopBarActionsProps {
  calendarView: CalendarViewType;
  currentLabel: string;
  categoryFilter: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewSelect: (view: CalendarViewType) => void;
  onCategorySelect: (value: string) => void;
  onCreate: () => void;
}
