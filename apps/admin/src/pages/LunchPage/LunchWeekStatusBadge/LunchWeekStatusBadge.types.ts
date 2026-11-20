export enum LunchWeekStatus {
  NoMenu = "no-menu",
  Draft = "draft",
  Published = "published",
}

export interface LunchWeekStatusBadgeProps {
  status: LunchWeekStatus;
}
