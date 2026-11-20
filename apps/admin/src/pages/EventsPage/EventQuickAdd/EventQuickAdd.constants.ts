import { EventCategory } from "@edumarketing/domain";

import type { QuickAddSlot, QuickAddValues } from "./EventQuickAdd.types";

export const QUICK_ADD_COPY = {
  titlePlaceholder: "Add title",
  save: "Save",
  moreOptions: "More options",
  categoryLabel: "Category",
  placeLabel: "Location",
  startLabel: "Start",
  endLabel: "End",
  allDayLabel: "All day",
};

export const buildQuickAddInitialValues = (slot: QuickAddSlot): QuickAddValues => ({
  title: "",
  startsAt: slot.start.toISOString(),
  endsAt: slot.end.toISOString(),
  isAllDay: slot.isAllDay,
  category: EventCategory.School,
  place: "",
});
