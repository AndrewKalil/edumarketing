import { LunchItemKind } from "@edumarketing/domain";

import type { LunchItemFormValues } from "./LunchPage.types";

export const LUNCH_PAGE_COPY = {
  title: "Lunch menus",
  loading: "Loading lunch menus",
  today: "Today",
  previousWeek: "Previous week",
  nextWeek: "Next week",
  weekPicker: "Go to week",
  copyLastWeek: "Copy last week",
  copyLastWeekUnavailable: "There's no menu for the previous week to copy.",
  copyNextWeek: "Copy to next week",
  repeatWeek: "Repeat until a date",
  uploadMenu: "Upload term menu",
  copied: "Menu copied. Review it before it goes live.",
  repeated: (createdCount: number, skippedCount: number) =>
    `Created ${createdCount} ${createdCount === 1 ? "week" : "weeks"}, skipped ${skippedCount}.`,
  copyTargetExists: "A menu for that week already exists. Open it.",
  nextWeekMissing: "Next week's menu isn't ready.",
  nextWeekMissingHint: "Families will see \"Menu to be confirmed\" for every day until you add it.",
  copyToNextWeekAction: "Copy this week to next week",
  stillSaving: "Still saving. Try again in a moment.",
  weekRemoved: "Menu removed from your draft.",
  removeFailed: "Couldn't remove that menu. Try again.",
} as const;

export const LUNCH_WEEK_QUERY_PARAM = "week";

// First weekday (Thursday) on which the "next week isn't ready" banner shows.
export const LUNCH_BANNER_FIRST_WEEKDAY = 4;

export const LUNCH_ITEM_SORT_STEP = 1;
export const LUNCH_FIRST_WEEKDAY = 1;

export const LUNCH_ITEM_FORM_INITIAL_VALUES: Omit<LunchItemFormValues, "weekday"> = {
  name: "",
  kind: LunchItemKind.Main,
  price: "",
  isSpecial: false,
  dietaryTags: [],
  description: "",
  imageMediaId: null,
};
export const LUNCH_SUNDAY_ISO_WEEKDAY = 7;
export const LUNCH_DAYS_PER_WEEK_STEP = 7;

// Dates on this screen are plain calendar dates, so they are formatted in UTC to never shift a day.
export const LUNCH_DATE_TIMEZONE = "UTC";

// DraftChange.draftId of a change that is still in the save queue and has no server id yet.
export const QUEUED_DRAFT_ID = "queued";
