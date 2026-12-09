import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent, MouseEvent } from "react";

import { LIGHTBOX_STEP_NEXT, LIGHTBOX_STEP_PREVIOUS } from "./GalleryLightbox.constants";
import type { GalleryLightboxProps } from "./GalleryLightbox.types";

export const useGalleryLightbox = (props: Pick<GalleryLightboxProps, "onClose" | "onStep">) => {
  const { onClose, onStep } = props;
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The tile that had focus when the lightbox opened; focus goes back to it on close.
  const triggerRef = useRef<Element | null>(typeof document === "undefined" ? null : document.activeElement);

  // A modal <dialog> traps Tab and closes on Esc. It is removed from the page on close, so focus is put back by hand.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const trigger = triggerRef.current;
    dialog.addEventListener("close", onClose);
    dialog.showModal();
    return () => {
      dialog.removeEventListener("close", onClose);
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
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
