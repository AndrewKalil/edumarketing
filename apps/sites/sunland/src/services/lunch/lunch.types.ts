import type { LunchItemKind } from "@edumarketing/domain";

import type { LunchWeekLabel } from "./lunch.constants";

export interface PublicLunchItem {
  id: string;
  name: string;
  description: string | null;
  kind: LunchItemKind;
  isSpecial: boolean;
  price: number | null;
  dietaryTags: string[];
}

export interface PublicLunchDay {
  id: string;
  // 1 = Monday ... 5 = Friday.
  weekday: number;
  isNoLunch: boolean;
  note: string | null;
  items: PublicLunchItem[];
}

export interface CurrentLunchWeek {
  label: LunchWeekLabel;
  week: {
    id: string;
    // YYYY-MM-DD, a Monday.
    weekStart: string;
    title: string | null;
    notesMd: string | null;
  };
  days: PublicLunchDay[];
}
