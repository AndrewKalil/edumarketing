import type { CSSProperties } from "react";

import { Photo, PhotoRatio, Section } from "~components";
import { MOSAIC_COPY } from "~constants/copy/home";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { MosaicGalleryLink } from "./MosaicGalleryLink";
import styles from "./PhotoMosaic.module.scss";
import { getMosaicLayout } from "./PhotoMosaic.utils";
import type { PhotoMosaicProps } from "./PhotoMosaic.types";

export const PhotoMosaic = (props: PhotoMosaicProps) => {
  const { band, photos } = props;
  const layout = getMosaicLayout(photos.length);

  return (
    <Section band={band}>
      <h2 className={ui.h2}>{MOSAIC_COPY.heading}</h2>
      <div className={styles.mosaic}>
        {layout.map((tile, index) => {
          const photo = photos[index];
          const tileStyle = { "--tile-column": tile.column, "--tile-row": tile.row } as CSSProperties;
          return (
            <div className={styles.tile} key={photo.id} style={tileStyle}>
              <Photo
                alt={photo.imageAlt ?? ""}
                position={photo.imagePosition}
                ratio={PhotoRatio.Fill}
                sizes={MOSAIC_COPY.imageSizes}
                src={getImageUrl(photo.imagePath)}
                srcSet={getImageSrcSet(photo.imagePath)}
              />
            </div>
          );
        })}
      </div>
      <MosaicGalleryLink />
    </Section>
  );
};
