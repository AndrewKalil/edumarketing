export const EVENTS_TABLE = "events";

export const EVENTS_QUERY_KEYS = {
  all: ["content", "events"],
  list: (schoolId: string) => ["content", "events", "list", schoolId],
};

export enum EventField {
  Title = "title",
  Category = "category",
  Place = "place",
  DescriptionMd = "description_md",
  StartsAt = "starts_at",
  EndsAt = "ends_at",
  IsAllDay = "is_all_day",
  IsHidden = "is_hidden",
  ImageMediaId = "image_media_id",
  LinkLabel = "link_label",
  LinkUrl = "link_url",
  DocumentMediaId = "document_media_id",
  TeamId = "team_id",
}

// Where an event sits in the admin: the live-site state plus "draft" for one that exists only in my draft.
export enum EventDisplayStatus {
  Draft = "draft",
  Archived = "archived",
  Hidden = "hidden",
  Past = "past",
  Upcoming = "upcoming",
}
