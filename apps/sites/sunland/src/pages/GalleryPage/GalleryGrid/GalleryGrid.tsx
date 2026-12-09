import { GALLERY_PRIORITY_TILE_COUNT } from "../GalleryPage.constants";
import { GalleryTile } from "../GalleryTile";
import styles from "./GalleryGrid.module.scss";
import type { GalleryGridProps } from "./GalleryGrid.types";

export const GalleryGrid = (props: GalleryGridProps) => {
  const { photos, onOpen } = props;

  return (
    <ul className={styles.photos}>
      {photos.map((photo, index) => (
        <GalleryTile index={index} isPriority={index < GALLERY_PRIORITY_TILE_COUNT} key={photo.id} onOpen={onOpen} photo={photo} />
      ))}
    </ul>
  );
};
