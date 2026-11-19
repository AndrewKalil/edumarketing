import type { EventMonthGroup } from "@edumarketing/domain";

import type { EventEntry } from "~hooks";

export interface EventsMonthGroupProps {
  group: EventMonthGroup<EventEntry & { startsAt: string }>;
  timezone: string;
}
