import type { CalendarViewType } from "../CalendarView";

export interface CalendarTopBarActionsProps {
  calendarView: CalendarViewType;
  currentLabel: string;
  categoryFilter: string | null;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewSelect: (view: CalendarViewType) => void;
  onCategorySelect: (value: string | null) => void;
  onCreate: () => void;
}
