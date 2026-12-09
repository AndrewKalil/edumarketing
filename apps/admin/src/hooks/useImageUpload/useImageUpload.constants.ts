export enum ImageUploadStatus {
  Empty = "empty",
  Processing = "processing",
  AwaitingAlt = "awaiting-alt",
  Error = "error",
}

export enum ImageUploadErrorCode {
  WrongType = "wrong-type",
  HeicUnsupported = "heic-unsupported",
  StorageFull = "storage-full",
  UploadFailed = "upload-failed",
  SaveFailed = "save-failed",
}

export const IMAGE_ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const IMAGE_HEIC_TYPES = ["image/heic", "image/heif"];
export const IMAGE_HEIC_EXTENSIONS = [".heic", ".heif"];
export const SMALL_PHOTO_WIDTH = 800;
export const WEBP_MIME_TYPE = "image/webp";
export const FULL_VARIANT_SUFFIX = "-2000";
export const MEDIUM_VARIANT_WIDTH = 1200;
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;
