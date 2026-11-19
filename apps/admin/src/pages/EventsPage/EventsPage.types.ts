import type { EventCategory } from "@edumarketing/domain";

import type { EventEntry } from "~hooks";
import type { SchoolYear } from "~services";

import type { EventTab } from "./EventsPage.constants";

export interface FilterEventEntriesOptions {
  entries: EventEntry[];
  tab: EventTab;
  // null shows every category.
  category: EventCategory | null;
  // The school's current year, for "Past this year"; null shows every past event.
  currentYear: SchoolYear | null;
  timezone: string;
}
