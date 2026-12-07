import cn from "classnames";
import { ImagePlus } from "lucide-react";

import { IMAGE_ACCEPT_ATTRIBUTE, IMAGE_FIELD_COPY } from "../ImageField.constants";
import { ImageInputVariant } from "../ImageField.types";
import { useImageDropzone } from "./ImageDropzone.hooks";
import type { ImageDropzoneProps } from "./ImageDropzone.types";

export const ImageDropzone = (props: ImageDropzoneProps) => {
  const { id, aspectRatio, variant, isDisabled, onFileSelected } = props;
  const { inputRef, onOpenHandler, onInputChangeHandler, onDragOverHandler, onDropHandler } = useImageDropzone({
    onFileSelected,
  });

  const isCompact = variant !== ImageInputVariant.Wide;
  const title = variant === ImageInputVariant.Logo ? IMAGE_FIELD_COPY.logoDropzoneTitle : IMAGE_FIELD_COPY.dropzoneTitle;

  return (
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
        disabled={isDisabled}
        className={cn(
          "flex w-full items-center justify-center rounded-lg border border-dashed border-gray-300 text-center",
          isCompact ? "h-[72px] flex-row gap-3 px-4" : "flex-col gap-1 p-4",
        )}
        style={isCompact ? undefined : { aspectRatio }}
        onClick={onOpenHandler}
        onDragOver={onDragOverHandler}
        onDrop={onDropHandler}
      >
        <ImagePlus aria-hidden="true" />
        <span className="flex flex-col items-start">
          <span className="font-medium">{title}</span>
          <span className="text-sm">{IMAGE_FIELD_COPY.dropzoneHint}</span>
        </span>
      </button>
    </>
  );
};
