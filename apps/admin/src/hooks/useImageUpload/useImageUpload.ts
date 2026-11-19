import { useCallback, useRef, useState } from "react";
import { MediaBucket, buildMediaPath, getResponsiveVariantPath } from "@edumarketing/domain";

import { createMedia, getMediaPublicUrl, getStorageUsage, uploadMediaFile } from "~services";
import { ImageDecodeError, processImage } from "~utils";

import {
  FULL_VARIANT_SUFFIX,
  ImageUploadErrorCode,
  ImageUploadStatus,
  MEDIUM_VARIANT_WIDTH,
  SMALL_PHOTO_WIDTH,
  WEBP_MIME_TYPE,
} from "./useImageUpload.constants";
import { StorageFullError, getFileTypeError, stripExtension } from "./useImageUpload.utils";
import type {
  ConfirmAltValues,
  PendingImage,
  UseImageUploadOptions,
  UseImageUploadResult,
} from "./useImageUpload.types";

const getErrorCode = (error: unknown, file: File): ImageUploadErrorCode => {
  if (error instanceof StorageFullError) return ImageUploadErrorCode.StorageFull;
  if (error instanceof ImageDecodeError) return getFileTypeError(file) ?? ImageUploadErrorCode.WrongType;
  return ImageUploadErrorCode.UploadFailed;
};

// Resize in the browser, upload two sizes, then wait for alt text before the media row exists.
export const useImageUpload = (options: UseImageUploadOptions): UseImageUploadResult => {
  const { schoolId, onConfirmed } = options;
  const [status, setStatus] = useState<ImageUploadStatus>(ImageUploadStatus.Empty);
  const [errorCode, setErrorCode] = useState<ImageUploadErrorCode | null>(null);
  const [pendingImage, setPendingImage] = useState<PendingImage | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const lastFileRef = useRef<File | null>(null);
  const runIdRef = useRef(0);

  const onCancelHandler = useCallback(() => {
    runIdRef.current += 1;
    lastFileRef.current = null;
    setStatus(ImageUploadStatus.Empty);
    setErrorCode(null);
    setPendingImage(null);
  }, []);

  const onFileSelectedHandler = useCallback(
    async (file: File) => {
      runIdRef.current += 1;
      const runId = runIdRef.current;
      lastFileRef.current = file;
      setErrorCode(null);

      const typeError = getFileTypeError(file);
      if (typeError !== null) {
        setErrorCode(typeError);
        setStatus(ImageUploadStatus.Error);
        return;
      }

      setStatus(ImageUploadStatus.Processing);
      try {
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
        if (runId !== runIdRef.current) return;
        setPendingImage({
          path,
          mimeType,
          sizeBytes: processed.full.blob.size,
          width: processed.width,
          height: processed.height,
          previewUrl: getMediaPublicUrl(MediaBucket.Images, path),
          isSmall: processed.width < SMALL_PHOTO_WIDTH,
        });
        setStatus(ImageUploadStatus.AwaitingAlt);
      } catch (error) {
        if (runId !== runIdRef.current) return;
        setErrorCode(getErrorCode(error, file));
        setStatus(ImageUploadStatus.Error);
      }
    },
    [schoolId],
  );

  const onConfirmAltHandler = useCallback(
    async (values: ConfirmAltValues) => {
      if (pendingImage === null) return;
      setIsSaving(true);
      try {
        const media = await createMedia({
          schoolId,
          bucket: MediaBucket.Images,
          path: pendingImage.path,
          mimeType: pendingImage.mimeType,
          sizeBytes: pendingImage.sizeBytes,
          width: pendingImage.width,
          height: pendingImage.height,
          altText: values.isDecorative ? null : values.altText.trim(),
          isDecorative: values.isDecorative,
        });
        onConfirmed(media.id);
        onCancelHandler();
      } catch {
        setErrorCode(ImageUploadErrorCode.SaveFailed);
      } finally {
        setIsSaving(false);
      }
    },
    [pendingImage, schoolId, onConfirmed, onCancelHandler],
  );

  const onRetryHandler = useCallback(() => {
    if (lastFileRef.current !== null) void onFileSelectedHandler(lastFileRef.current);
  }, [onFileSelectedHandler]);

  return {
    status,
    errorCode,
    pendingImage,
    isSaving,
    onFileSelectedHandler,
    onConfirmAltHandler,
    onRetryHandler,
    onCancelHandler,
  };
};
