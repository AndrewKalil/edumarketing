import type { LunchDayOption, LunchItemFormValues } from "../LunchPage.types";

export interface LunchItemDrawerProps {
  isOpen: boolean;
  isMobile: boolean;
  // Set when editing an existing item (Delete shown, Save needs a change); null when adding a new one.
  itemId: string | null;
  initialValues: LunchItemFormValues;
  dayOptions: LunchDayOption[];
  onClose: () => void;
  onSave: (values: LunchItemFormValues) => void;
  onDelete: (itemId: string) => void;
}

export interface GetLunchItemDrawerTitleOptions {
  isNew: boolean;
  // "Mon 16 Nov", or null when the chosen weekday has no option.
  dayLabel: string | null;
}
