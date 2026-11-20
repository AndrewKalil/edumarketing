import { LunchWeekStatus } from "./LunchWeekStatusBadge.types";

export const LUNCH_WEEK_STATUS_LABELS: Record<LunchWeekStatus, string> = {
  [LunchWeekStatus.NoMenu]: "No menu yet",
  [LunchWeekStatus.Draft]: "Draft",
  [LunchWeekStatus.Published]: "Published",
};
