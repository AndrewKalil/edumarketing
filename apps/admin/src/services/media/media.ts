import { MediaBucket, buildMediaPath } from "@edumarketing/domain";
import { executeQuery, preparePayload } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import { getStorageUsage } from "../dashboard";
import {
  MEDIA_CLEANUP_FINISH_RPC,
  MEDIA_CLEANUP_PENDING_RPC,
  MEDIA_TABLE,
  PDF_MIME_TYPE,
  STORAGE_CACHE_CONTROL_SECONDS,
} from "./media.constants";
import type {
  FinishMediaCleanupOptions,
  Media,
  MediaInsert,
  MediaInsertRow,
  PendingMediaCleanup,
  RemoveStorageFilesOptions,
  UploadDocumentFileOptions,
  UploadMediaFileOptions,
} from "./media.types";

export const getMediaById = (mediaId: string): Promise<Media | null> =>
  executeQuery<Media | null>(supabase.from(MEDIA_TABLE).select("*").eq("id", mediaId).maybeSingle());

// Live immediately (any editor may insert); it only reaches the site once a draft change points at it.
export const createMedia = (payload: MediaInsert): Promise<Media> =>
  executeQuery<Media>(supabase.from(MEDIA_TABLE).insert(preparePayload(payload) as unknown as MediaInsertRow).select().single());

export const uploadMediaFile = async (options: UploadMediaFileOptions): Promise<void> => {
  const { bucket, path, blob } = options;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, blob, { contentType: blob.type, upsert: false, cacheControl: STORAGE_CACHE_CONTROL_SECONDS });
  if (error) throw new Error(error.message);
};

export const getMediaPublicUrl = (bucket: MediaBucket, path: string): string =>
  supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;

export const getMediaByIds = (mediaIds: string[]): Promise<Media[]> =>
  mediaIds.length === 0
    ? Promise.resolve([])
    : executeQuery<Media[]>(supabase.from(MEDIA_TABLE).select("*").in("id", mediaIds));

export class StorageFullError extends Error {}

// Storage check, upload as chosen (no conversion) and media row. The file is validated by the caller.
// It only reaches the site once a draft change points at the returned media.
export const uploadDocumentFile = async (options: UploadDocumentFileOptions): Promise<Media> => {
  const { schoolId, file } = options;
  const usage = await getStorageUsage(schoolId);
  if (usage.bytesUsed >= usage.bytesLimit) throw new StorageFullError();
  const path = buildMediaPath({
    schoolId,
    fileName: file.name,
    uniqueId: crypto.randomUUID(),
    year: new Date().getFullYear(),
  });
  await uploadMediaFile({ bucket: MediaBucket.Documents, path, blob: file });
  return createMedia({ schoolId, bucket: MediaBucket.Documents, path, mimeType: PDF_MIME_TYPE, sizeBytes: file.size });
};

// Files queued by the database when a document is deleted or its file is replaced (school admins only).
export const getPendingMediaCleanup = (schoolId: string): Promise<PendingMediaCleanup[]> =>
  executeQuery<PendingMediaCleanup[]>(supabase.rpc(MEDIA_CLEANUP_PENDING_RPC, { p_school: schoolId }));

// SQL cannot delete the file itself, so the client removes it through the Storage API.
export const removeStorageFiles = async (options: RemoveStorageFilesOptions): Promise<void> => {
  const { bucket, paths } = options;
  const { error } = await supabase.storage.from(bucket).remove(paths);
  if (error) throw new Error(error.message);
};

// Deletes the media rows of files already removed from Storage; returns how many were deleted.
export const finishMediaCleanup = async (options: FinishMediaCleanupOptions): Promise<number> => {
  const { schoolId, mediaIds } = options;
  const { data, error } = await supabase.rpc(MEDIA_CLEANUP_FINISH_RPC, { p_school: schoolId, p_media: mediaIds });
  if (error) throw new Error(error.message);
  return data;
};
