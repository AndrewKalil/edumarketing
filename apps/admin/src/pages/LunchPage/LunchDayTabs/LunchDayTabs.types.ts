import type { LunchDayColumn } from "../LunchPage.types";

export interface LunchDayTabsProps {
  columns: LunchDayColumn[];
  selectedWeekday: number;
  onSelect: (weekday: number) => void;
}

export interface LunchDayTabLabel {
  // "Fri"
  weekday: string;
  // "20"
  dayOfMonth: string;
}
