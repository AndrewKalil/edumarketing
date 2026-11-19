import type { AnnouncementEntry } from "~hooks";

export interface AnnouncementRowProps {
  entry: AnnouncementEntry;
  timezone: string;
  now: Date;
}
