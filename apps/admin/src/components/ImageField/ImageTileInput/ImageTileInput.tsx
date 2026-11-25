import { Spin } from "antd";
import cn from "classnames";
import { Camera } from "lucide-react";

import { ImageAltForm } from "../ImageAltForm";
import { ImageErrorAlert } from "../ImageErrorAlert";
import { IMAGE_ACCEPT_ATTRIBUTE, IMAGE_FIELD_COPY } from "../ImageField.constants";
import { ImageInputVariant } from "../ImageField.types";
import { IMAGE_TILE_ICON_SIZE } from "./ImageTileInput.constants";
import { useImageTileInput } from "./ImageTileInput.hooks";
import type { ImageTileInputProps } from "./ImageTileInput.types";

// WhatsApp-style photo: the photo is the button. On a mouse a scrim with a camera appears on hover or focus; on a touch
// screen (no hover) a camera badge is always shown. With no photo yet the tile says "Add photo". Choosing a file asks
// for the description (the media row is created once it is confirmed), then the new photo replaces the old.
export const ImageTileInput = (props: ImageTileInputProps) => {
  const { id, value, aspectRatio, allowDecorative, isReadOnly, fallback } = props;
  const { upload, imageUrl, isProcessing, isAwaitingAlt, inputRef, onOpenHandler, onInputChangeHandler, onDragOverHandler, onDropHandler } =
    useImageTileInput(props);
  const { errorCode, pendingImage, isSaving, onRetryHandler } = upload;
  const hasPhoto = value !== null && imageUrl !== null;
  const label = hasPhoto ? IMAGE_FIELD_COPY.tileChange : IMAGE_FIELD_COPY.tileAdd;

  return (
    <div className="flex flex-col gap-2">
      {errorCode !== null && <ImageErrorAlert errorCode={errorCode} onRetry={onRetryHandler} />}
      {isAwaitingAlt && pendingImage !== null ? (
        <ImageAltForm
          pendingImage={pendingImage}
          allowDecorative={allowDecorative}
          isSaving={isSaving}
          aspectRatio={aspectRatio}
          variant={ImageInputVariant.Compact}
          onConfirm={upload.onConfirmAltHandler}
          onCancel={upload.onCancelHandler}
        />
      ) : (
        <>
          <input
            ref={inputRef}
            type="file"
            accept={IMAGE_ACCEPT_ATTRIBUTE}
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={onInputChangeHandler}
          />
          <button
            id={id}
            type="button"
            aria-label={label}
            disabled={Boolean(isReadOnly) || isProcessing}
            className="group relative block w-full cursor-pointer overflow-hidden rounded-md border-0 bg-[color:var(--color-tint-2)] p-0 disabled:cursor-default"
            style={{ aspectRatio }}
            onClick={onOpenHandler}
            onDragOver={onDragOverHandler}
            onDrop={onDropHandler}
          >
            {hasPhoto ? (
              <img src={imageUrl} alt="" className="h-full w-full object-cover object-top" />
            ) : (
              <span className="flex h-full w-full items-center justify-center">{fallback}</span>
            )}
            {!isReadOnly && !isProcessing && hasPhoto && (
              <>
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[color-mix(in_srgb,var(--color-primary-deep)_55%,transparent)] text-sm font-medium text-[color:var(--color-white)] opacity-0 transition-opacity duration-100 motion-reduce:transition-none group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">
                  <Camera size={IMAGE_TILE_ICON_SIZE} aria-hidden="true" />
                  {label}
                </span>
                <span className="absolute bottom-2 right-2 hidden h-10 w-10 items-center justify-center rounded-full border border-solid border-[color:var(--color-white)] bg-[color:var(--color-primary)] text-[color:var(--color-white)] [@media(hover:none)]:flex">
                  <Camera size={IMAGE_TILE_ICON_SIZE} aria-hidden="true" />
                </span>
              </>
            )}
            {!isReadOnly && !isProcessing && !hasPhoto && (
              <span className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5 text-sm font-medium text-[color:var(--color-primary)]">
                <Camera size={IMAGE_TILE_ICON_SIZE} aria-hidden="true" />
                {label}
              </span>
            )}
            {isProcessing && (
              <span
                className={cn(
                  "absolute inset-0 flex items-center justify-center",
                  "bg-[color-mix(in_srgb,var(--color-white)_75%,transparent)]",
                )}
              >
                <Spin tip={IMAGE_FIELD_COPY.processing} />
              </span>
            )}
          </button>
        </>
      )}
    </div>
  );
};
