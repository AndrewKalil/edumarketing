import type { CurrentLunchWeek, SchoolDocument } from "~services";

export interface LunchSectionProps {
  lunchWeek: CurrentLunchWeek | null;
  menuDocument: SchoolDocument | null;
}
