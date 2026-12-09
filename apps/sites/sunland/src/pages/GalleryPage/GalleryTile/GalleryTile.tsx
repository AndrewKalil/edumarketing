import { useCallback } from "react";

import { SmartImage } from "~components";
import { GALLERY_COPY } from "~constants/copy/gallery";
import { getImageSrcSet, getImageUrl } from "~services";

import { GALLERY_TILE_SIZES } from "../GalleryPage.constants";
import styles from "./GalleryTile.module.scss";
import type { GalleryTileProps } from "./GalleryTile.types";

export const GalleryTile = (props: GalleryTileProps) => {
  const { photo, index, isPriority, onOpen } = props;

  const onClickHandler = useCallback(() => onOpen(index), [index, onOpen]);

  return (
    <li>
      <button aria-label={photo.title ?? photo.imageAlt ?? GALLERY_COPY.openPhoto} className={styles.tile} onClick={onClickHandler} type="button">
        <SmartImage
          alt={photo.imageAlt ?? ""}
          isPriority={isPriority}
          position={photo.imagePosition}
          sizes={GALLERY_TILE_SIZES}
          src={getImageUrl(photo.imagePath)}
          srcSet={getImageSrcSet(photo.imagePath)}
        />
      </button>
    </li>
  );
};
