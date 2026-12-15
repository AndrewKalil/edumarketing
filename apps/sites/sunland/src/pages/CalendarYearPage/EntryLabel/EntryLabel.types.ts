import type { YearEntry } from "../CalendarYearPage.types";

export interface EntryLabelProps {
  entry: YearEntry;
  isPast: boolean;
  // One line with an ellipsis, for a cell of fixed size.
  isSingleLine?: boolean;
}
