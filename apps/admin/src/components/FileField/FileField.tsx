import { FormControlLabel } from "@kalortech/shared-components";
import { Alert, Button, Spin } from "antd";
import { FilePlus } from "lucide-react";

import { useIsReadOnly } from "~hooks";

import { FILE_FIELD_COPY, DOCUMENT_ACCEPT_ATTRIBUTE } from "./FileField.constants";
import { useFileField } from "./FileField.hooks";
import { getFileErrorMessage } from "./FileField.utils";
import { FilledFile } from "./FilledFile";
import type { FileFieldProps } from "./FileField.types";

// Empty -> Uploading -> Filled, with a clear error and Retry. A required file cannot be removed, only replaced.
export const FileField = (props: FileFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired } = props;
  const { mediaId, isUploading, error, inputRef, onOpenPickerHandler, onInputChangeHandler, onRetryHandler, onRemoveHandler } =
    useFileField({ tableName, rowId, field, effectiveValue });
  const isContextReadOnly = useIsReadOnly();
  const isFieldReadOnly = Boolean(isReadOnly) || isContextReadOnly;

  return (
    <FormControlLabel label={label} name={field} required={isRequired}>
      <div className="flex flex-col items-start gap-2">
        <input
          ref={inputRef}
          type="file"
          accept={DOCUMENT_ACCEPT_ATTRIBUTE}
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={onInputChangeHandler}
        />
        {error !== null && <Alert className="w-full" type="error" showIcon title={getFileErrorMessage(error)} />}
        {error !== null && (
          <Button size="small" onClick={onRetryHandler}>
            {FILE_FIELD_COPY.retry}
          </Button>
        )}
        {isUploading && <Spin tip={FILE_FIELD_COPY.uploading} />}
        {!isUploading && mediaId === null && (
          <Button id={field} icon={<FilePlus aria-hidden="true" />} disabled={isFieldReadOnly} onClick={onOpenPickerHandler}>
            {FILE_FIELD_COPY.dropzoneTitle}
          </Button>
        )}
        {!isUploading && mediaId === null && <span className="text-sm">{FILE_FIELD_COPY.dropzoneHint}</span>}
        {!isUploading && mediaId !== null && (
          <FilledFile
            mediaId={mediaId}
            isReadOnly={isFieldReadOnly}
            isRemovable={!isRequired}
            onReplace={onOpenPickerHandler}
            onRemove={onRemoveHandler}
          />
        )}
      </div>
    </FormControlLabel>
  );
};
