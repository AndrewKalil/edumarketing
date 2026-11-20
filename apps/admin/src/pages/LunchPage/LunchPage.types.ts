import type { DraftChange, LunchDay, LunchItem, LunchItemKind } from "@edumarketing/domain";

import type { LunchWeekView } from "~hooks";
import type { DraftChangeInput } from "~services";

// One weekday of the shown week. `day` is null while the week has no menu yet (nothing is stored for it).
export interface LunchDayColumn {
  weekday: number;
  // YYYY-MM-DD
  date: string;
  day: LunchDay | null;
  items: LunchItem[];
  isToday: boolean;
}

// What the drawer is doing: adding an item to a weekday, or editing an existing item.
export type LunchDrawerState = { mode: "create"; weekday: number } | { mode: "edit"; itemId: string };

// The drawer form as typed: price is text until Save, and the weekday is the "Move to day" choice.
export interface LunchItemFormValues {
  name: string;
  kind: LunchItemKind;
  price: string;
  isSpecial: boolean;
  dietaryTags: string[];
  description: string;
  imageMediaId: string | null;
  weekday: number;
}

// The same item as stored: empty price and description are null.
export interface LunchItemDraftValues {
  name: string;
  kind: LunchItemKind;
  price: number | null;
  isSpecial: boolean;
  dietaryTags: string[];
  description: string | null;
  imageMediaId: string | null;
}

export interface AddLunchItemOptions {
  weekday: number;
  values: LunchItemDraftValues;
}

export interface GetLunchItemFieldChangesOptions {
  item: LunchItem;
  values: LunchItemDraftValues;
  // The day the item belongs to after Save (its own day unless "Day" was changed).
  dayId: string;
  // The position it takes when it moves to another day.
  sortOrder: number;
}

export interface ToggleNoLunchOptions {
  weekday: number;
  isNoLunch: boolean;
}

export interface ReorderLunchItemsOptions {
  items: LunchItem[];
}

export interface BuildLunchWeekCreationOptions {
  // YYYY-MM-DD Monday of the week to create.
  monday: string;
  // The first real edit: a new item on this weekday...
  firstItem?: AddLunchItemOptions;
  // ...or a No lunch toggle on this weekday.
  noLunchWeekday?: number;
}

export interface LunchWeekCreation {
  changes: DraftChangeInput[];
  weekId: string;
  itemId: string | null;
}

export interface GetLunchColumnsOptions {
  monday: string;
  today: string;
  weekView: LunchWeekView | null;
}

export interface GetWeekRemovalChangesOptions {
  changes: DraftChange[];
  weekView: LunchWeekView;
}

export interface LunchDayOption {
  value: number;
  label: string;
}

// What the shown week has: days with a menu (items or No lunch), the days still to be confirmed, and the item total.
export interface LunchWeekSummary {
  menuDays: number;
  // YYYY-MM-DD of each weekday with no items that is not a No lunch day.
  unconfirmedDates: string[];
  itemCount: number;
}
