import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { PhotoCaption } from "~components";
import { GALLERY_COPY } from "~constants/copy/gallery";
import { getImageSrcSet, getImageUrl } from "~services";

import { useGalleryLightbox } from "./GalleryLightbox.hooks";
import styles from "./GalleryLightbox.module.scss";
import type { GalleryLightboxProps } from "./GalleryLightbox.types";

export const GalleryLightbox = (props: GalleryLightboxProps) => {
  const { photo, index, count, onClose, onStep } = props;
  const { dialogRef, onCloseClickHandler, onBackdropClickHandler, onKeyDownHandler, onPreviousHandler, onNextHandler } =
    useGalleryLightbox({ onClose, onStep });

  return (
    // The dialog element handles Esc and Tab itself; this click and these keys add backdrop-close and arrows.
    <dialog
      aria-label={GALLERY_COPY.dialogLabel}
      className={styles.dialog}
      onClick={onBackdropClickHandler}
      onKeyDown={onKeyDownHandler}
      ref={dialogRef}
    >
      <div className={styles.body}>
        <img
          alt={photo.imageAlt ?? ""}
          className={styles.image}
          src={getImageUrl(photo.imagePath)}
          srcSet={getImageSrcSet(photo.imagePath)}
        />
        {(photo.title || photo.caption) && (
          <p className={styles.caption}>
            <PhotoCaption caption={photo.caption} title={photo.title} />
          </p>
        )}
        <div className={styles.bar}>
          <span aria-live="polite" className={styles.position}>
            {index + 1} {GALLERY_COPY.position.separator} {count}
          </span>
          <div className={styles.controls}>
            {count > 1 && (
              <>
                <button aria-label={GALLERY_COPY.previous} className={styles.control} onClick={onPreviousHandler} type="button">
                  <ChevronLeft aria-hidden="true" size={20} />
                </button>
                <button aria-label={GALLERY_COPY.next} className={styles.control} onClick={onNextHandler} type="button">
                  <ChevronRight aria-hidden="true" size={20} />
                </button>
              </>
            )}
            <button aria-label={GALLERY_COPY.close} className={styles.control} onClick={onCloseClickHandler} type="button">
              <X aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
