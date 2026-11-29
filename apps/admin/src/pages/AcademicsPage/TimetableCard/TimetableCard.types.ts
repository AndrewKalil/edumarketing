import type { TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

export interface TimetableCardProps {
  schedule: TimetableSchedule;
  // This schedule's times, in website order.
  rows: TimetableSlot[];
  // Ids of rows created in my draft; removing one deletes it instead of archiving.
  newRowIds: ReadonlySet<string>;
  isReadOnly: boolean;
  shouldFocus: boolean;
  onFocused: () => void;
  onRemoveSchedule: (schedule: TimetableSchedule) => void;
}
