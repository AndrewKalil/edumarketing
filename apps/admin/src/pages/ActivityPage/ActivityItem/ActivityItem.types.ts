import type { ActivityFeedEntry } from "~services";

export interface ActivityItemProps {
  entry: ActivityFeedEntry;
  actorNames: Record<string, string>;
  titles: Record<string, string>;
  now: Date;
  timezone: string;
}
