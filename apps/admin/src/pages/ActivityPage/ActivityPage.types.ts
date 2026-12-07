import type { ActivityFeedEntry } from "~services";

export interface BuildActivitySentenceOptions {
  entry: ActivityFeedEntry;
  actorNames: Record<string, string>;
  titles: Record<string, string>;
  sectionLabels: Record<string, string>;
}
