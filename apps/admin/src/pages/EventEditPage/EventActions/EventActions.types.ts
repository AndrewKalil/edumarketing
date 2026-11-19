import type { CalendarEvent } from "~services";

export interface EventActionsProps {
  event: CalendarEvent;
  // The row exists only in my draft.
  isNew: boolean;
}

export interface GetEventMenuItemsOptions {
  isArchived: boolean;
  // The role may delete content at all (school admins).
  canDelete: boolean;
  // The row is archived or created in this draft, so the database allows deleting it.
  isDeletable: boolean;
}
