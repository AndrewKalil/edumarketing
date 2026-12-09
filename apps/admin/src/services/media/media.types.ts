import type { Database } from "@edumarketing/backend/types";
import type { MediaBucket } from "@edumarketing/domain";

export interface Media {
  id: string;
  schoolId: string;
  bucket: MediaBucket;
  path: string;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  altText: string | null;
  isDecorative: boolean;
  focalPoint: string | null;
  // Bulk uploads (gallery) may have no description yet; publishing is blocked until one is set.
  altPending: boolean;
}

export interface MediaInsert {
  schoolId: string;
  bucket: MediaBucket;
  path: string;
  mimeType: string;
  sizeBytes: number;
  width?: number | null;
  height?: number | null;
  altText?: string | null;
  isDecorative?: boolean;
  // True when alt text may be empty (bulk upload); the gallery refuses to publish such a photo.
  altPending?: boolean;
}

export interface UploadMediaFileOptions {
  bucket: MediaBucket;
  path: string;
  blob: Blob;
}

export type MediaInsertRow = Database["public"]["Tables"]["media"]["Insert"];

export interface UploadDocumentFileOptions {
  schoolId: string;
  file: File;
}

// A file queued for removal after its document was deleted or its file replaced.
export interface PendingMediaCleanup {
  mediaId: string;
  bucket: MediaBucket;
  path: string;
}

export interface RemoveStorageFilesOptions {
  bucket: MediaBucket;
  paths: string[];
}

export interface FinishMediaCleanupOptions {
  schoolId: string;
  mediaIds: string[];
}
