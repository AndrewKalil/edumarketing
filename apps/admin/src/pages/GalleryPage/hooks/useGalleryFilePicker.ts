import { useCallback, useRef } from "react";
import type { ChangeEvent, DragEvent } from "react";

// The hidden file input behind every "add photos" button, and drops anywhere on the sheet.
export const useGalleryFilePicker = (onFiles: (files: File[]) => void) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const onOpenPickerHandler = useCallback(() => inputRef.current?.click(), []);

  const onInputChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onFiles(Array.from(event.target.files ?? []));
      event.target.value = "";
    },
    [onFiles],
  );

  const onDragOverHandler = useCallback((event: DragEvent<HTMLElement>) => event.preventDefault(), []);

  const onDropHandler = useCallback(
    (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      onFiles(Array.from(event.dataTransfer.files));
    },
    [onFiles],
  );

  return { inputRef, onOpenPickerHandler, onInputChangeHandler, onDragOverHandler, onDropHandler };
};
