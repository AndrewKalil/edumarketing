import { calendarDateToString, getMondayOfWeek, toCalendarDate } from "@edumarketing/domain";

import {
  CHECKLIST_DATE_LOCALE,
  CHECKLIST_LABELS,
  CHECKLIST_ORDER,
  CHECKLIST_STORAGE_PREFIX,
} from "./FirstRunChecklist.constants";
import type {
  ChecklistHiddenKeyOptions,
  ChecklistInputs,
  ChecklistState,
  GetCurrentMondayOptions,
} from "./FirstRunChecklist.types";

export const getChecklistState = (inputs: ChecklistInputs): ChecklistState => {
  const items = CHECKLIST_ORDER.map((key) => ({ key, label: CHECKLIST_LABELS[key], isDone: inputs[key] }));
  return {
    items,
    doneCount: items.filter((item) => item.isDone).length,
    totalCount: items.length,
  };
};

// Monday (YYYY-MM-DD) of the current week, read in the school's time zone.
export const getCurrentMonday = (options: GetCurrentMondayOptions): string => {
  const { now, timeZone } = options;
  const today = new Intl.DateTimeFormat(CHECKLIST_DATE_LOCALE, { timeZone }).format(now);
  return calendarDateToString(getMondayOfWeek(toCalendarDate(today)));
};

export const getHiddenStorageKey = (options: ChecklistHiddenKeyOptions): string =>
  `${CHECKLIST_STORAGE_PREFIX}:${options.userId}:${options.schoolId}`;

export const getProgressText = (state: ChecklistState): string => `${state.doneCount} of ${state.totalCount} done`;
