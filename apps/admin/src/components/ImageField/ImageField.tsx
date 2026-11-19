import { FormControlLabel } from "@kalortech/shared-components";
import { Spin } from "antd";

import { ImageUploadStatus } from "~hooks";
import { useIsReadOnly } from "~providers";

import { ImageAltForm } from "./ImageAltForm";
import { ImageDropzone } from "./ImageDropzone";
import { ImageErrorAlert } from "./ImageErrorAlert";
import { IMAGE_FIELD_COPY } from "./ImageField.constants";
import { useImageField } from "./ImageField.hooks";
import { ImagePreview } from "./ImagePreview";
import type { ImageFieldProps } from "./ImageField.types";

// Empty -> Processing -> AwaitingAlt -> Filled. The media row exists only after alt text is confirmed.
export const ImageField = (props: ImageFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, aspectRatio, allowDecorative, isReadOnly } = props;
  const { mediaId, upload, onRemoveHandler } = useImageField({ tableName, rowId, field, effectiveValue });
  const isContextReadOnly = useIsReadOnly();
  const isFieldReadOnly = Boolean(isReadOnly) || isContextReadOnly;
  const { status, errorCode, pendingImage, isSaving, onFileSelectedHandler, onRetryHandler } = upload;
  const isProcessing = status === ImageUploadStatus.Processing;
  const isAwaitingAlt = status === ImageUploadStatus.AwaitingAlt && pendingImage !== null;

  return (
    <FormControlLabel label={label} name={field} layout="vertical">
      <div className="flex flex-col gap-2">
        {errorCode !== null && <ImageErrorAlert errorCode={errorCode} onRetry={onRetryHandler} />}
        {isProcessing && <Spin tip={IMAGE_FIELD_COPY.processing} />}
        {isAwaitingAlt && (
          <ImageAltForm
            pendingImage={pendingImage}
            allowDecorative={allowDecorative}
            isSaving={isSaving}
            aspectRatio={aspectRatio}
            onConfirm={upload.onConfirmAltHandler}
            onCancel={upload.onCancelHandler}
          />
        )}
        {!isProcessing && !isAwaitingAlt && mediaId === null && (
          <ImageDropzone
            id={field}
            aspectRatio={aspectRatio}
            isDisabled={isFieldReadOnly}
            onFileSelected={onFileSelectedHandler}
          />
        )}
        {!isProcessing && !isAwaitingAlt && mediaId !== null && (
          <ImagePreview
            mediaId={mediaId}
            aspectRatio={aspectRatio}
            isReadOnly={isFieldReadOnly}
            onFileSelected={onFileSelectedHandler}
            onRemove={onRemoveHandler}
          />
        )}
      </div>
    </FormControlLabel>
  );
};
