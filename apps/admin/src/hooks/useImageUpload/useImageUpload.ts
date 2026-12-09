import { useCallback, useRef, useState } from "react";
import { MediaBucket } from "@edumarketing/domain";

import { StorageFullError, createMedia } from "~services";
import { ImageDecodeError } from "~utils";

import { uploadResizedImage } from "./uploadResizedImage";
import { ImageUploadErrorCode, ImageUploadStatus } from "./useImageUpload.constants";
import { getFileTypeError } from "./useImageUpload.utils";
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
        const image = await uploadResizedImage({ schoolId, file });
        if (runId !== runIdRef.current) return;
        setPendingImage(image);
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
