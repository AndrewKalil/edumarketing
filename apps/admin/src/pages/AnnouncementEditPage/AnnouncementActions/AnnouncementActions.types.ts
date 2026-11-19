import type { Announcement } from "~services";

export interface AnnouncementActionsProps {
  announcement: Announcement;
  // The row exists only in my draft.
  isNew: boolean;
}

export interface GetAnnouncementMenuItemsOptions {
  isArchived: boolean;
  // The role may delete content at all (school admins).
  canDelete: boolean;
  // The row is archived or created in this draft, so the database allows deleting it.
  isDeletable: boolean;
}
