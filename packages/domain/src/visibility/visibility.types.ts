export enum AnnouncementStatus {
  Archived = "archived",
  Scheduled = "scheduled",
  Expired = "expired",
  Live = "live",
}

export interface AnnouncementVisibilityFields {
  publishAt: string | Date;
  expiresAt?: string | Date | null;
  archivedAt?: string | Date | null;
}

export interface AnnouncementSortFields {
  isPinned: boolean;
  publishAt: string | Date;
}

// Time is always passed in; nothing here reads the clock.
export interface VisibilityContext {
  now: Date;
}
