import type { Database } from "@edumarketing/backend/types";

export type ActivityAction = Database["public"]["Enums"]["activity_action"];
export type ActivitySection = Database["public"]["Enums"]["section_key"];

export interface ActivityEntry {
  id: number;
  userId: string | null;
  section: ActivitySection | null;
  action: ActivityAction;
  summary: string | null;
  createdAt: string;
}

// One row of the full feed: the entry plus what it points at.
export interface ActivityFeedEntry extends ActivityEntry {
  tableName: string;
  rowId: string | null;
}

// Dates are school-local calendar days (YYYY-MM-DD); the service converts them to UTC bounds.
export interface ActivityFilters {
  section: ActivitySection | null;
  userId: string | null;
  fromDate: string | null;
  toDate: string | null;
}

export interface GetActivityPageOptions {
  schoolId: string;
  timezone: string;
  filters: ActivityFilters;
  // id of the last entry already loaded; the next page holds older entries
  cursor: number | null;
}

export interface ActivityPage {
  entries: ActivityFeedEntry[];
  // person names keyed by user id; titles keyed `${tableName}:${rowId}`
  actorNames: Record<string, string>;
  titles: Record<string, string>;
  nextCursor: number | null;
}

export interface ActivityPerson {
  userId: string;
  name: string;
}

export interface ActivityRangeBounds {
  from: string | null;
  to: string | null;
}

export interface GetActivityRangeBoundsOptions {
  filters: Pick<ActivityFilters, "fromDate" | "toDate">;
  timezone: string;
}
