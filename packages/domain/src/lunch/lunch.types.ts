import type { LunchItemKind } from "../enums";

export interface LunchWeek {
  id: string;
  schoolId: string;
  // YYYY-MM-DD, always a Monday.
  weekStart: string;
  title: string | null;
  notesMd: string | null;
  copiedFromWeekId: string | null;
}

export interface LunchDay {
  id: string;
  weekId: string;
  // 1 = Monday ... 5 = Friday.
  weekday: number;
  isNoLunch: boolean;
  note: string | null;
}

export interface LunchItem {
  id: string;
  dayId: string;
  name: string;
  description: string | null;
  kind: LunchItemKind;
  isSpecial: boolean;
  price: number | null;
  dietaryTags: string[];
  imageMediaId: string | null;
  sortOrder: number;
}

export interface GetRepeatTargetMondaysOptions {
  // YYYY-MM-DD Monday of the week being repeated.
  sourceMonday: string;
  // YYYY-MM-DD, any day; the week that contains it is the last one filled.
  until: string;
}
