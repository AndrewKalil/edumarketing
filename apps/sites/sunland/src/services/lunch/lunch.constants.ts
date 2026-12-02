export const CURRENT_LUNCH_WEEK_RPC = "get_current_lunch_week";

export enum LunchWeekLabel {
  Current = "current",
  Next = "next",
  Last = "last",
}

export const LUNCH_QUERY_KEYS = {
  currentWeek: ["lunch", "currentWeek"],
};
