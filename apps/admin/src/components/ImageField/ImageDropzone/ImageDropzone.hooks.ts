import { useCallback, useRef } from "react";
import type { ChangeEvent, DragEvent } from "react";

import type { UseImageDropzoneOptions } from "./ImageDropzone.types";

export const useImageDropzone = (options: UseImageDropzoneOptions) => {
  const { onFileSelected } = options;
  const inputRef = useRef<HTMLInputElement>(null);

  const onOpenHandler = useCallback(() => inputRef.current?.click(), []);

  const onInputChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const [file] = Array.from(event.target.files ?? []);
      event.target.value = "";
      if (file) onFileSelected(file);
    },
    [onFileSelected],
  );

  const onDragOverHandler = useCallback((event: DragEvent<HTMLButtonElement>) => event.preventDefault(), []);

  const onDropHandler = useCallback(
    (event: DragEvent<HTMLButtonElement>) => {
      event.preventDefault();
      const [file] = Array.from(event.dataTransfer.files);
      if (file) onFileSelected(file);
    },
    [onFileSelected],
  );

  return { inputRef, onOpenHandler, onInputChangeHandler, onDragOverHandler, onDropHandler };
};
