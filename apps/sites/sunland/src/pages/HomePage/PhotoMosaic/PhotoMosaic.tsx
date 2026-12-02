
import { Photo, PhotoRatio, Section } from "~components";
import { MOSAIC_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import { LARGE_PHOTO_COUNT } from "./PhotoMosaic.constants";
import styles from "./PhotoMosaic.module.scss";
import type { PhotoMosaicProps } from "./PhotoMosaic.types";

export const PhotoMosaic = (props: PhotoMosaicProps) => {
  const { band } = props;

  return (
    <Section band={band}>
      <h2 className={ui.h2}>{MOSAIC_COPY.heading}</h2>
      <div className={styles.mosaic}>
        {MOSAIC_COPY.items.map((item, index) => (
          <Photo
            alt={item.alt}
            caption={
              <>
                <b>{item.title}</b> {item.caption}
              </>
            }
            className={styles.item}
            key={item.src}
            position={item.position}
            ratio={index < LARGE_PHOTO_COUNT ? PhotoRatio.Wide : PhotoRatio.Square}
            src={item.src}
          />
        ))}
      </div>
    </Section>
  );
};
