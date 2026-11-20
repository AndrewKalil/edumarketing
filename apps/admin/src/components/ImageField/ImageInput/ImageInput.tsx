import { FormControlLabel } from "@kalortech/shared-components";
import { Spin } from "antd";

import { ImageUploadStatus, useIsReadOnly } from "~hooks";

import { ImageAltForm } from "../ImageAltForm";
import { ImageDropzone } from "../ImageDropzone";
import { ImageErrorAlert } from "../ImageErrorAlert";
import { IMAGE_FIELD_COPY } from "../ImageField.constants";
import { ImageInputVariant } from "../ImageField.types";
import { ImagePreview } from "../ImagePreview";
import { useImageInput } from "./ImageInput.hooks";
import type { ImageInputProps } from "./ImageInput.types";

// Empty -> Processing -> AwaitingAlt -> Filled. The media row exists only after alt text is confirmed.
export const ImageInput = (props: ImageInputProps) => {
  const { label, name, value, aspectRatio, variant = ImageInputVariant.Wide, allowDecorative, isReadOnly, onChange } = props;
  const { upload, onRemoveHandler } = useImageInput({ onChange });
  const isContextReadOnly = useIsReadOnly();
  const isFieldReadOnly = Boolean(isReadOnly) || isContextReadOnly;
  const { status, errorCode, pendingImage, isSaving, onFileSelectedHandler, onRetryHandler } = upload;
  const isProcessing = status === ImageUploadStatus.Processing;
  const isAwaitingAlt = status === ImageUploadStatus.AwaitingAlt && pendingImage !== null;

  return (
    <FormControlLabel label={label} name={name} layout="vertical">
      <div className="flex flex-col gap-2">
        {errorCode !== null && <ImageErrorAlert errorCode={errorCode} onRetry={onRetryHandler} />}
        {isProcessing && <Spin tip={IMAGE_FIELD_COPY.processing} />}
        {isAwaitingAlt && (
          <ImageAltForm
            pendingImage={pendingImage}
            allowDecorative={allowDecorative}
            isSaving={isSaving}
            aspectRatio={aspectRatio}
            variant={variant}
            onConfirm={upload.onConfirmAltHandler}
            onCancel={upload.onCancelHandler}
          />
        )}
        {!isProcessing && !isAwaitingAlt && value === null && (
          <ImageDropzone
            id={name}
            aspectRatio={aspectRatio}
            variant={variant}
            isDisabled={isFieldReadOnly}
            onFileSelected={onFileSelectedHandler}
          />
        )}
        {!isProcessing && !isAwaitingAlt && value !== null && (
          <ImagePreview
            mediaId={value}
            aspectRatio={aspectRatio}
            variant={variant}
            isReadOnly={isFieldReadOnly}
            onFileSelected={onFileSelectedHandler}
            onRemove={onRemoveHandler}
          />
        )}
      </div>
    </FormControlLabel>
  );
};
