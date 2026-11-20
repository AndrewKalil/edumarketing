import type { EventEntry } from "~hooks";

export interface YearViewProps {
  year: number;
  entries: EventEntry[];
  timezone: string;
  onMonthSelect: (year: number, month: number) => void;
}
