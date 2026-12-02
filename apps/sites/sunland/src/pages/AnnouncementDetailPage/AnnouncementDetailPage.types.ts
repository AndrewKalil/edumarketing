import type { Announcement } from "~services";

export interface AnnouncementStateInput {
  // undefined while unknown, null when the database has no live announcement at this address.
  announcement: Announcement | null | undefined;
  isError: boolean;
}

export interface AnnouncementLoaderArgs {
  params: Record<string, string | undefined>;
}
