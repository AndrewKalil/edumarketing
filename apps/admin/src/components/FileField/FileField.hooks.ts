import { useCallback, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import { AutosaveMode, useAutosaveField, useCurrentSchool } from "~hooks";
import { StorageFullError, uploadDocumentFile } from "~services";

import { FileUploadErrorCode } from "./FileField.constants";
import { validateDocumentFile } from "./FileField.utils";
import type { FileUploadError, UseFileFieldOptions } from "./FileField.types";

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
      const validationError = await validateDocumentFile(file);
      if (validationError !== null) {
        setError({ code: validationError, sizeBytes: file.size, mimeType: file.type });
        return;
      }
      setIsUploading(true);
      try {
        const media = await uploadDocumentFile({ schoolId: school?.id ?? "", file });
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
