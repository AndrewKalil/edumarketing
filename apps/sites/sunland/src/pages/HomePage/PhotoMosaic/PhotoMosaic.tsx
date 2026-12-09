import { Photo, PhotoCaption, Section } from "~components";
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
        {photos.map((photo, index) => (
          <Photo
            alt={photo.imageAlt ?? ""}
            caption={photo.title || photo.caption ? <PhotoCaption caption={photo.caption} title={photo.title} /> : undefined}
            className={layout[index].span}
            key={photo.id}
            position={photo.imagePosition}
            ratio={layout[index].ratio}
            sizes={MOSAIC_COPY.imageSizes}
            src={getImageUrl(photo.imagePath)}
            srcSet={getImageSrcSet(photo.imagePath)}
          />
        ))}
      </div>
      <MosaicGalleryLink />
    </Section>
  );
};
