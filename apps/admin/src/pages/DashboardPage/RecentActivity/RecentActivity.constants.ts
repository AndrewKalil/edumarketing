import type { ActivityAction } from "~services";

export const RECENT_ACTIVITY_TITLE = "Recent activity";
export const RECENT_ACTIVITY_LIMIT = 8;
export const RECENT_ACTIVITY_EMPTY = "No activity yet.";

export const ACTIVITY_ACTION_LABELS: Record<ActivityAction, string> = {
  create: "Created",
  update: "Updated",
  publish: "Published",
  unpublish: "Unpublished",
  archive: "Archived",
  delete: "Deleted",
};
