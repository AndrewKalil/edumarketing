import { EventDisplayStatus } from "~services";

export const EVENT_STATUS_BADGES: Record<EventDisplayStatus, { label: string; color: string }> = {
  [EventDisplayStatus.Draft]: { label: "Draft", color: "default" },
  [EventDisplayStatus.Upcoming]: { label: "Upcoming", color: "success" },
  [EventDisplayStatus.Past]: { label: "Past", color: "default" },
  [EventDisplayStatus.Hidden]: { label: "Hidden", color: "warning" },
  [EventDisplayStatus.Archived]: { label: "Archived", color: "default" },
};
