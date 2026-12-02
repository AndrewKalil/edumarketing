import type { SchoolEvent } from "~services";

export interface EventCardProps {
  event: SchoolEvent;
}

export interface EventLabels {
  date: string;
  // Empty for all-day events.
  time: string;
}
