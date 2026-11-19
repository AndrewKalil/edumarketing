import { ImagePlus } from "lucide-react";

import { IMAGE_ACCEPT_ATTRIBUTE, IMAGE_FIELD_COPY } from "../ImageField.constants";
import { useImageDropzone } from "./ImageDropzone.hooks";
import type { ImageDropzoneProps } from "./ImageDropzone.types";

export const ImageDropzone = (props: ImageDropzoneProps) => {
  const { id, aspectRatio, isDisabled, onFileSelected } = props;
  const { inputRef, onOpenHandler, onInputChangeHandler, onDragOverHandler, onDropHandler } = useImageDropzone({
    onFileSelected,
  });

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
        className="flex w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-gray-300 p-4 text-center"
        style={{ aspectRatio }}
        onClick={onOpenHandler}
        onDragOver={onDragOverHandler}
        onDrop={onDropHandler}
      >
        <ImagePlus aria-hidden="true" />
        <span className="font-medium">{IMAGE_FIELD_COPY.dropzoneTitle}</span>
        <span className="text-sm">{IMAGE_FIELD_COPY.dropzoneHint}</span>
      </button>
    </>
  );
};
