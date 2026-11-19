import { toSchoolDateString } from "@edumarketing/domain";

import type { EventEntry } from "~hooks";

import { EventTab } from "./EventsPage.constants";
import type { FilterEventEntriesOptions } from "./EventsPage.types";

const isInYear = (startsAt: string, options: Pick<FilterEventEntriesOptions, "currentYear" | "timezone">): boolean => {
  const { currentYear, timezone } = options;
  if (currentYear === null) return true;
  const day = toSchoolDateString(startsAt, timezone);
  return day >= currentYear.startsOn && day <= currentYear.endsOn;
};

// Upcoming: not over, soonest first. Past this year: over and in the current school year, latest first.
// All: everything, archived included.
export const filterEventEntries = (options: FilterEventEntriesOptions): EventEntry[] => {
  const { entries, tab, category } = options;
  const byCategory = entries.filter((entry) => category === null || entry.event.category === category);
  switch (tab) {
    case EventTab.Upcoming:
      return byCategory.filter((entry) => entry.event.archivedAt === null && !entry.isPast);
    case EventTab.Past:
      return byCategory
        .filter((entry) => entry.event.archivedAt === null && entry.isPast && isInYear(entry.event.startsAt, options))
        .reverse();
    case EventTab.All:
      return byCategory;
    default: {
      const exhaustive: never = tab;
      throw new Error(`Unhandled tab: ${String(exhaustive)}`);
    }
  }
};
