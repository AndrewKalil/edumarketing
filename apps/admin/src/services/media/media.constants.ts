export const MEDIA_TABLE = "media";

export const MEDIA_QUERY_KEYS = {
  all: ["content", "media"],
  byId: (mediaId: string) => ["content", "media", mediaId],
};

export const STORAGE_CACHE_CONTROL_SECONDS = "31536000";
