export const ANNOUNCEMENTS_TABLE = "announcements";

export const ANNOUNCEMENTS_QUERY_KEYS = {
  all: ["content", "announcements"],
  list: (schoolId: string) => ["content", "announcements", "list", schoolId],
};

export enum AnnouncementField {
  Title = "title",
  Slug = "slug",
  Subtitle = "subtitle",
  BodyMd = "body_md",
  PublishAt = "publish_at",
  ExpiresAt = "expires_at",
  IsPinned = "is_pinned",
  IsWelcome = "is_welcome",
  ImageMediaId = "image_media_id",
  LinkUrl = "link_url",
  DocumentId = "document_id",
}


// The domain status plus "draft" for an announcement that exists only in my draft.
export enum AnnouncementDisplayStatus {
  Draft = "draft",
  Archived = "archived",
  Scheduled = "scheduled",
  Expired = "expired",
  Live = "live",
}
