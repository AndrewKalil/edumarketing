export const MEDIA_TABLE = "media";

export const MEDIA_QUERY_KEYS = {
  all: ["content", "media"],
  byId: (mediaId: string) => ["content", "media", mediaId],
};

export const STORAGE_CACHE_CONTROL_SECONDS = "31536000";

export const PDF_MIME_TYPE = "application/pdf";

export const MEDIA_CLEANUP_PENDING_RPC = "media_cleanup_pending";
export const MEDIA_CLEANUP_FINISH_RPC = "finish_media_cleanup";
