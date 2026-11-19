import { useCallback, useRef, useState } from "react";
import { MediaBucket, buildMediaPath } from "@edumarketing/domain";
import type { ChangeEvent } from "react";

import { AutosaveMode, useAutosaveField, useCurrentSchool } from "~hooks";
import { createMedia, getStorageUsage, uploadMediaFile } from "~services";

import { FileUploadErrorCode, PDF_MIME_TYPE } from "./FileField.constants";
import { validatePdf } from "./FileField.utils";
import type { FileUploadError, UseFileFieldOptions } from "./FileField.types";

class StorageFullError extends Error {}

// Validate, upload as chosen (no conversion), create the media row, then link it through the draft.
export const useFileField = (options: UseFileFieldOptions) => {
  const { tableName, rowId, field, effectiveValue } = options;
  const { school } = useCurrentSchool();
  const { value: mediaId, onChange } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Change,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<FileUploadError | null>(null);
  const lastFileRef = useRef<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const uploadFile = useCallback(
    async (file: File) => {
      lastFileRef.current = file;
      setError(null);
      const validationError = await validatePdf(file);
      if (validationError !== null) {
        setError({ code: validationError, sizeBytes: file.size });
        return;
      }
      setIsUploading(true);
      try {
        const schoolId = school?.id ?? "";
        const usage = await getStorageUsage(schoolId);
        if (usage.bytesUsed >= usage.bytesLimit) throw new StorageFullError();
        const path = buildMediaPath({
          schoolId,
          fileName: file.name,
          uniqueId: crypto.randomUUID(),
          year: new Date().getFullYear(),
        });
        await uploadMediaFile({ bucket: MediaBucket.Documents, path, blob: file });
        const media = await createMedia({
          schoolId,
          bucket: MediaBucket.Documents,
          path,
          mimeType: PDF_MIME_TYPE,
          sizeBytes: file.size,
        });
        onChange({ target: { value: media.id } });
      } catch (uploadError) {
        const code = uploadError instanceof StorageFullError ? FileUploadErrorCode.StorageFull : FileUploadErrorCode.UploadFailed;
        setError({ code, sizeBytes: file.size });
      } finally {
        setIsUploading(false);
      }
    },
    [school, onChange],
  );

  const onOpenPickerHandler = useCallback(() => inputRef.current?.click(), []);

  const onInputChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const [file] = Array.from(event.target.files ?? []);
      event.target.value = "";
      if (file) void uploadFile(file);
    },
    [uploadFile],
  );

  const onRetryHandler = useCallback(() => {
    if (lastFileRef.current !== null) void uploadFile(lastFileRef.current);
  }, [uploadFile]);

  const onRemoveHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  return { mediaId, isUploading, error, inputRef, onOpenPickerHandler, onInputChangeHandler, onRetryHandler, onRemoveHandler };
};
