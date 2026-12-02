import type { CurrentLunchWeek } from "~services";

export interface LunchContext {
  now: Date;
  timezone: string;
}

export interface LunchMenuProps {
  lunchWeek: CurrentLunchWeek;
}
