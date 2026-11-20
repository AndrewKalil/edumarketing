import { LunchItemKind } from "@edumarketing/domain";
import type { LunchDay, LunchItem, LunchWeek } from "@edumarketing/domain";

import type { LunchWeekView, ToLunchWeekViewsOptions } from "./useLunchOverlay.types";

// A row created in my draft carries only the columns it was created with; the database fills in the rest
// when it is published. Fill the same defaults here so the screen never meets an undefined field.
const normalizeWeek = (week: LunchWeek): LunchWeek => ({
  ...week,
  title: week.title ?? null,
  notesMd: week.notesMd ?? null,
  copiedFromWeekId: week.copiedFromWeekId ?? null,
});

const normalizeDay = (day: LunchDay): LunchDay => ({
  ...day,
  isNoLunch: day.isNoLunch ?? false,
  note: day.note ?? null,
});

const normalizeItem = (item: LunchItem): LunchItem => ({
  ...item,
  description: item.description ?? null,
  kind: item.kind ?? LunchItemKind.Main,
  isSpecial: item.isSpecial ?? false,
  price: item.price ?? null,
  dietaryTags: item.dietaryTags ?? [],
  imageMediaId: item.imageMediaId ?? null,
  sortOrder: item.sortOrder ?? 0,
});

// Weeks with their days and items, assembled from the overlay rows (live + my draft). Oldest week first.
export const toLunchWeekViews = (options: ToLunchWeekViewsOptions): LunchWeekView[] => {
  const { weekRows, dayRows, itemRows } = options;

  const itemsByDay = new Map<string, LunchItem[]>();
  itemRows.forEach((entry) => {
    itemsByDay.set(entry.row.dayId, [...(itemsByDay.get(entry.row.dayId) ?? []), normalizeItem(entry.row)]);
  });

  const daysByWeek = new Map<string, LunchDay[]>();
  dayRows.forEach((entry) => {
    daysByWeek.set(entry.row.weekId, [...(daysByWeek.get(entry.row.weekId) ?? []), normalizeDay(entry.row)]);
  });

  return weekRows
    .map((entry) => ({
      week: normalizeWeek(entry.row),
      isNew: entry.isNew,
      days: (daysByWeek.get(entry.row.id) ?? [])
        .sort((first, second) => first.weekday - second.weekday)
        .map((day) => ({
          day,
          items: (itemsByDay.get(day.id) ?? []).sort((first, second) => first.sortOrder - second.sortOrder),
        })),
    }))
    .sort((first, second) => first.week.weekStart.localeCompare(second.week.weekStart));
};
