import type { PublicLunchDay } from "~services";

export interface LunchDayRowProps {
  day: PublicLunchDay;
  isToday: boolean;
}
