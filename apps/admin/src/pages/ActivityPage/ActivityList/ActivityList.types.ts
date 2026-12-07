import type { ActivityFeedEntry } from "~services";

export interface ActivityListProps {
  entries: ActivityFeedEntry[];
  actorNames: Record<string, string>;
  titles: Record<string, string>;
  timezone: string;
}
