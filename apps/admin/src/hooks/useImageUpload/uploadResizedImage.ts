import { MediaBucket, buildMediaPath, getResponsiveVariantPath } from "@edumarketing/domain";

import { StorageFullError, getMediaPublicUrl, getStorageUsage, uploadMediaFile } from "~services";
import { processImage } from "~utils";

import { FULL_VARIANT_SUFFIX, MEDIUM_VARIANT_WIDTH, SMALL_PHOTO_WIDTH, WEBP_MIME_TYPE } from "./useImageUpload.constants";
import { stripExtension } from "./useImageUpload.utils";
import type { PendingImage, UploadResizedImageOptions } from "./useImageUpload.types";

// Storage check, resize in the browser and upload two sizes. The media row is created by the caller.
export const uploadResizedImage = async (options: UploadResizedImageOptions): Promise<PendingImage> => {
  const { schoolId, file } = options;
  const usage = await getStorageUsage(schoolId);
  if (usage.bytesUsed >= usage.bytesLimit) throw new StorageFullError();
  const processed = await processImage(file);
  const mimeType = processed.full.blob.type;
  const extension = mimeType === WEBP_MIME_TYPE ? "webp" : "jpg";
  const path = buildMediaPath({
    schoolId,
    fileName: `${stripExtension(file.name)}${FULL_VARIANT_SUFFIX}.${extension}`,
    uniqueId: crypto.randomUUID(),
    year: new Date().getFullYear(),
  });
  await uploadMediaFile({ bucket: MediaBucket.Images, path, blob: processed.full.blob });
  await uploadMediaFile({
    bucket: MediaBucket.Images,
    path: getResponsiveVariantPath(path, MEDIUM_VARIANT_WIDTH),
    blob: processed.medium.blob,
  });
  return {
    path,
    mimeType,
    sizeBytes: processed.full.blob.size,
    width: processed.width,
    height: processed.height,
    previewUrl: getMediaPublicUrl(MediaBucket.Images, path),
    isSmall: processed.width < SMALL_PHOTO_WIDTH,
  };
};
