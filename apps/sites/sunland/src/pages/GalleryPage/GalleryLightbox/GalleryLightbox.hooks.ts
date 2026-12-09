import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

import { LIGHTBOX_STEP_NEXT, LIGHTBOX_STEP_PREVIOUS } from "./GalleryLightbox.constants";
import type { GalleryLightboxProps } from "./GalleryLightbox.types";

export const useGalleryLightbox = (props: Pick<GalleryLightboxProps, "onClose" | "onStep">) => {
  const { onClose, onStep } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A modal <dialog> traps Tab, closes on Esc and puts focus back on the tile that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.addEventListener("close", onClose);
    dialog.showModal();
    return () => {
      dialog.removeEventListener("close", onClose);
      if (dialog.open) dialog.close();
    };
  }, [onClose]);

  const onCloseClickHandler = useCallback(() => dialogRef.current?.close(), []);

  // A click on the dark backdrop lands on the dialog itself.
  const onBackdropClickHandler = useCallback((event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  }, []);

  const onKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDialogElement>) => {
      if (event.key === "ArrowLeft") onStep(LIGHTBOX_STEP_PREVIOUS);
      if (event.key === "ArrowRight") onStep(LIGHTBOX_STEP_NEXT);
    },
    [onStep],
  );

  const onPreviousHandler = useCallback(() => onStep(LIGHTBOX_STEP_PREVIOUS), [onStep]);
  const onNextHandler = useCallback(() => onStep(LIGHTBOX_STEP_NEXT), [onStep]);

  return { dialogRef, onCloseClickHandler, onBackdropClickHandler, onKeyDownHandler, onPreviousHandler, onNextHandler };
};
