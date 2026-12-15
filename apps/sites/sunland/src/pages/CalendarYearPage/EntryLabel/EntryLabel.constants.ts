import { CalendarEntryKind } from "@edumarketing/domain";

// Which style in EntryLabel.module.scss each kind of entry uses.
export const KIND_CLASSES: Record<CalendarEntryKind, string> = {
  [CalendarEntryKind.Event]: "event",
  [CalendarEntryKind.Holiday]: "holiday",
  [CalendarEntryKind.TermStart]: "term",
  [CalendarEntryKind.TermEnd]: "term",
};
