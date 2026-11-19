import { executeQuery, preparePayload } from "@kalortech/shared-logic";
import type { MediaBucket } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import {
  MEDIA_TABLE,
  STORAGE_CACHE_CONTROL_SECONDS,
} from "./media.constants";
import type { Media, MediaInsert, MediaInsertRow, UploadMediaFileOptions } from "./media.types";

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
