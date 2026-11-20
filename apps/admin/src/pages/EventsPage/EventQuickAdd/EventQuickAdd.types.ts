import type { EventCategory } from "@edumarketing/domain";
import type { DatePickerProps, DateTimePickerProps } from "@kalortech/shared-components";

// Convenience aliases for the picker change events used in EventQuickAdd handlers.
export type DateTimePickerChange = Parameters<NonNullable<DateTimePickerProps["onChange"]>>[0];
export type DatePickerChange = Parameters<NonNullable<DatePickerProps["onChange"]>>[0];

export interface QuickAddSlot {
  start: Date;
  end: Date;
  isAllDay: boolean;
}

export interface QuickAddValues {
  title: string;
  startsAt: string;
  endsAt: string;
  isAllDay: boolean;
  category: EventCategory;
  place: string;
}

export interface EventQuickAddProps {
  slot: QuickAddSlot;
  timezone: string;
  onClose: () => void;
  onSave: (values: QuickAddValues) => string; // returns new rowId
  onMoreOptions: (rowId: string) => void;
}
