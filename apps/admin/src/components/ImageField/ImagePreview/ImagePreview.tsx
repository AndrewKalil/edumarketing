import { Button, Spin } from "antd";
import cn from "classnames";

import { TextField } from "../../fields";
import { FocusPointDialog } from "../FocusPointDialog";
import { useImageDropzone } from "../ImageDropzone/ImageDropzone.hooks";
import { IMAGE_ACCEPT_ATTRIBUTE, IMAGE_FIELD_COPY } from "../ImageField.constants";
import { ImageInputVariant } from "../ImageField.types";
import { IMAGE_PREVIEW_COPY, MEDIA_ALT_TEXT_FIELD } from "./ImagePreview.constants";
import { useImagePreview } from "./ImagePreview.hooks";
import type { ImagePreviewProps } from "./ImagePreview.types";

// The Filled state: the saved photo with its description, focus point, Replace and Remove.
export const ImagePreview = (props: ImagePreviewProps) => {
  const { mediaId, aspectRatio, variant, isReadOnly, onFileSelected, onRemove } = props;
  const { row, imageUrl, isFocusDialogOpen, onFocusOpenHandler, onFocusCloseHandler, onFocusConfirmHandler } =
    useImagePreview(mediaId);
  const { inputRef, onOpenHandler, onInputChangeHandler } = useImageDropzone({ onFileSelected });

  if (row === null || imageUrl === null) return <Spin />;

  const isCompact = variant !== ImageInputVariant.Wide;
  const isLogo = variant === ImageInputVariant.Logo;
  const buttonSize = isCompact ? "small" : "middle";

  return (
    <div className={cn("gap-3", isCompact ? "flex items-start" : "flex flex-col")}>
      <img
        src={imageUrl}
        alt={row.isDecorative ? "" : (row.altText ?? "")}
        className={cn("rounded-lg", isLogo ? "object-contain" : "object-cover", isCompact ? "w-28 shrink-0" : "w-full")}
        style={{ aspectRatio, objectPosition: row.focalPoint ?? undefined }}
      />
      <div className={cn("flex flex-col gap-3", isCompact && "min-w-0 flex-1")}>
        {!row.isDecorative && (
          <TextField
            label={IMAGE_PREVIEW_COPY.altLabel}
            tableName="media"
            rowId={mediaId}
            field={MEDIA_ALT_TEXT_FIELD}
            effectiveValue={row.altText}
            isReadOnly={isReadOnly}
          />
        )}
        {row.isDecorative && <p className="text-sm">{IMAGE_PREVIEW_COPY.decorative}</p>}
        {!isReadOnly && (
          <div className="flex flex-wrap gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={IMAGE_ACCEPT_ATTRIBUTE}
              className="hidden"
              tabIndex={-1}
              aria-hidden="true"
              onChange={onInputChangeHandler}
            />
            {!isLogo && <Button size={buttonSize} onClick={onFocusOpenHandler}>{IMAGE_PREVIEW_COPY.setFocusPoint}</Button>}
            <Button size={buttonSize} onClick={onOpenHandler}>{IMAGE_FIELD_COPY.replace}</Button>
            <Button danger size={buttonSize} onClick={onRemove}>
              {IMAGE_FIELD_COPY.remove}
            </Button>
          </div>
        )}
      </div>
      <FocusPointDialog
        isOpen={isFocusDialogOpen}
        imageUrl={imageUrl}
        focalPoint={row.focalPoint}
        onConfirm={onFocusConfirmHandler}
        onCancel={onFocusCloseHandler}
      />
    </div>
  );
};
