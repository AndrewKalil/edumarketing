import { calendarDateToString, getLunchDayDate, getMondayOfWeek, toCalendarDate } from "@edumarketing/domain";

import {
  LUNCH_REMINDER_FIRST_WEEKDAY,
  NEEDS_ATTENTION_LABELS,
  NEEDS_ATTENTION_MAX,
  NEEDS_ATTENTION_ORDER,
  NEXT_WEEK_FIRST_WEEKDAY,
  NeedsAttentionKey,
  PERCENT_FACTOR,
  SCHOOL_DATE_LOCALE,
  SCHOOL_WEEKDAY_LOCALE,
  STORAGE_WARNING_RATIO,
  WEEKDAY_NUMBERS,
} from "./NeedsAttention.constants";
import type { NeedsAttentionContext, NeedsAttentionInputs, NeedsAttentionItem } from "./NeedsAttention.types";

// Monday = 1 … Sunday = 7, read in the school's time zone.
export const getSchoolWeekday = (options: NeedsAttentionContext): number => {
  const { now, timeZone } = options;
  const shortName = new Intl.DateTimeFormat(SCHOOL_WEEKDAY_LOCALE, { timeZone, weekday: "short" }).format(now);
  return WEEKDAY_NUMBERS[shortName] ?? 0;
};

// "YYYY-MM-DD" in the school's time zone, comparable with a date column as a string.
export const getSchoolDate = (options: NeedsAttentionContext): string => {
  const { now, timeZone } = options;
  return new Intl.DateTimeFormat(SCHOOL_DATE_LOCALE, { timeZone }).format(now);
};

const toCountItem = (key: NeedsAttentionKey, count: number | null): NeedsAttentionItem | null =>
  count !== null && count > 0
    ? { key, label: NEEDS_ATTENTION_LABELS[key], count, detail: null }
    : null;

const toFlagItem = (key: NeedsAttentionKey, isDue: boolean | null): NeedsAttentionItem | null =>
  isDue ? { key, label: NEEDS_ATTENTION_LABELS[key], count: null, detail: null } : null;

const getStorageItem = (storage: NeedsAttentionInputs["storage"]): NeedsAttentionItem | null => {
  if (!storage || storage.bytesLimit <= 0) return null;
  const ratio = storage.bytesUsed / storage.bytesLimit;
  const item = toFlagItem(NeedsAttentionKey.Storage, ratio > STORAGE_WARNING_RATIO);
  return item && { ...item, detail: `${Math.round(ratio * PERCENT_FACTOR)}% used` };
};

const getYearRolloverItem = (
  currentYear: NeedsAttentionInputs["currentYear"],
  context: NeedsAttentionContext,
): NeedsAttentionItem | null => {
  if (currentYear === undefined) return null;
  const isDue = currentYear === null || currentYear.endsOn < getSchoolDate(context);
  return toFlagItem(NeedsAttentionKey.YearRollover, isDue);
};

// Ordered, capped list of things a school admin should look at. Pure: the same inputs give the same list.
export const getNeedsAttention = (
  inputs: NeedsAttentionInputs,
  context: NeedsAttentionContext,
): NeedsAttentionItem[] => {
  const isLunchReminderDay = getSchoolWeekday(context) >= LUNCH_REMINDER_FIRST_WEEKDAY;

  const itemsByKey: Record<NeedsAttentionKey, NeedsAttentionItem | null> = {
    [NeedsAttentionKey.SubmittedDrafts]: toCountItem(NeedsAttentionKey.SubmittedDrafts, inputs.submittedDraftCount),
    [NeedsAttentionKey.StaleDrafts]: toCountItem(NeedsAttentionKey.StaleDrafts, inputs.staleDraftCount),
    [NeedsAttentionKey.LunchNextWeek]: toFlagItem(
      NeedsAttentionKey.LunchNextWeek,
      isLunchReminderDay && inputs.isNextLunchWeekMissing,
    ),
    [NeedsAttentionKey.IncompleteDocuments]: toCountItem(
      NeedsAttentionKey.IncompleteDocuments,
      inputs.incompleteDocumentCount,
    ),
    [NeedsAttentionKey.StudentsConsent]: toCountItem(
      NeedsAttentionKey.StudentsConsent,
      inputs.studentsNeedingConsentCount,
    ),
    [NeedsAttentionKey.UnreadMessages]: toCountItem(NeedsAttentionKey.UnreadMessages, inputs.unreadMessageCount),
    [NeedsAttentionKey.Storage]: getStorageItem(inputs.storage),
    [NeedsAttentionKey.YearRollover]: getYearRolloverItem(inputs.currentYear, context),
  };

  return NEEDS_ATTENTION_ORDER.map((key) => itemsByKey[key])
    .filter((item): item is NeedsAttentionItem => item !== null)
    .slice(0, NEEDS_ATTENTION_MAX);
};

// Monday of next week in the school's time zone, "YYYY-MM-DD": the week whose lunch menu is expected from Thursday on.
export const getNextLunchMonday = (options: NeedsAttentionContext): string =>
  getLunchDayDate(calendarDateToString(getMondayOfWeek(toCalendarDate(getSchoolDate(options)))), NEXT_WEEK_FIRST_WEEKDAY);
