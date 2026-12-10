export const MEDIA_TABLE = "media";

export const MEDIA_QUERY_KEYS = {
  all: ["content", "media"],
  byId: (mediaId: string) => ["content", "media", mediaId],
};

export const STORAGE_CACHE_CONTROL_SECONDS = "31536000";

export const PDF_MIME_TYPE = "application/pdf";
export const JPEG_MIME_TYPE = "image/jpeg";
export const PNG_MIME_TYPE = "image/png";
export const WEBP_MIME_TYPE = "image/webp";

export const DOCUMENT_MIME_TYPES = [PDF_MIME_TYPE, JPEG_MIME_TYPE, PNG_MIME_TYPE, WEBP_MIME_TYPE];

export const MEDIA_CLEANUP_PENDING_RPC = "media_cleanup_pending";
export const MEDIA_CLEANUP_FINISH_RPC = "finish_media_cleanup";
