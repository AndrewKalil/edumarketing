import { useCallback, useRef, useState } from "react";
import { MediaBucket } from "@edumarketing/domain";

import { IMAGE_ACCEPTED_TYPES, IMAGE_MAX_BYTES, uploadResizedImage, useAutosaveRow } from "~hooks";
import { GALLERY_TABLE, StorageFullError, createMedia } from "~services";

import { BULK_UPLOAD_CONCURRENCY, BulkUploadFailure, BulkUploadStatus } from "../GalleryPage.constants";
import type { BulkUploadItem, UseGalleryBulkUploadOptions } from "../GalleryPage.types";

const getPreflightFailure = (file: File): BulkUploadFailure | null => {
  if (!IMAGE_ACCEPTED_TYPES.includes(file.type)) return BulkUploadFailure.WrongType;
  if (file.size > IMAGE_MAX_BYTES) return BulkUploadFailure.TooLarge;
  return null;
};

const getFailure = (error: unknown): BulkUploadFailure =>
  error instanceof StorageFullError ? BulkUploadFailure.StorageFull : BulkUploadFailure.UploadFailed;

// Uploads many photos, a few at a time. Each becomes a draft photo whose media is alt-pending ("Needs a description").
export const useGalleryBulkUpload = (options: UseGalleryBulkUploadOptions) => {
  const { schoolId, currentYearId, categoryId, firstSortOrder } = options;
  const { createRow } = useAutosaveRow();
  const [items, setItems] = useState<BulkUploadItem[]>([]);
  const nextSortOrderRef = useRef(firstSortOrder);
  nextSortOrderRef.current = Math.max(nextSortOrderRef.current, firstSortOrder);
  const contextRef = useRef({ schoolId, currentYearId, categoryId });
  contextRef.current = { schoolId, currentYearId, categoryId };

  const updateItem = useCallback(
    (itemId: string, patch: Partial<BulkUploadItem>) =>
      setItems((previous) => previous.map((item) => (item.id === itemId ? { ...item, ...patch } : item))),
    [],
  );

  const uploadOne = useCallback(
    async (item: BulkUploadItem) => {
      updateItem(item.id, { status: BulkUploadStatus.Uploading, failure: null });
      try {
        const context = contextRef.current;
        const image = await uploadResizedImage({ schoolId: context.schoolId, file: item.file });
        const media = await createMedia({
          schoolId: context.schoolId,
          bucket: MediaBucket.Images,
          path: image.path,
          mimeType: image.mimeType,
          sizeBytes: image.sizeBytes,
          width: image.width,
          height: image.height,
          altText: null,
          isDecorative: false,
          altPending: true,
        });
        createRow({
          tableName: GALLERY_TABLE,
          initialValues: {
            imageMediaId: media.id,
            categoryId: context.categoryId,
            schoolYearId: context.currentYearId,
            sortOrder: nextSortOrderRef.current,
          },
        });
        nextSortOrderRef.current += 1;
        updateItem(item.id, { status: BulkUploadStatus.Done });
      } catch (error) {
        updateItem(item.id, { status: BulkUploadStatus.Failed, failure: getFailure(error) });
      }
    },
    [createRow, updateItem],
  );

  const runQueue = useCallback(
    async (queue: BulkUploadItem[]) => {
      const pending = [...queue];
      const worker = async () => {
        for (let item = pending.shift(); item; item = pending.shift()) await uploadOne(item);
      };
      await Promise.all(Array.from({ length: Math.min(BULK_UPLOAD_CONCURRENCY, queue.length) }, worker));
    },
    [uploadOne],
  );

  const onFilesHandler = useCallback(
    (files: File[]) => {
      const added = files.map<BulkUploadItem>((file) => {
        const failure = getPreflightFailure(file);
        return {
          id: crypto.randomUUID(),
          file,
          status: failure === null ? BulkUploadStatus.Waiting : BulkUploadStatus.Failed,
          failure,
        };
      });
      setItems((previous) => [...previous, ...added]);
      void runQueue(added.filter((item) => item.failure === null));
    },
    [runQueue],
  );

  const onRetryHandler = useCallback(
    (itemId: string) => {
      const item = items.find((candidate) => candidate.id === itemId);
      if (item && getPreflightFailure(item.file) === null) void runQueue([item]);
    },
    [items, runQueue],
  );

  const onClearHandler = useCallback(
    () =>
      setItems((previous) =>
        previous.filter((item) => item.status === BulkUploadStatus.Waiting || item.status === BulkUploadStatus.Uploading),
      ),
    [],
  );

  return { items, onFilesHandler, onRetryHandler, onClearHandler };
};
