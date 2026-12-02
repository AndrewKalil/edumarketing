import { Shirt } from "lucide-react";

import { Photo, PhotoRatio } from "~components";
import { getImageSrcSet, getImageUrl } from "~services";

import styles from "./UniformOptionPhoto.module.scss";
import type { UniformOptionPhotoProps } from "./UniformOptionPhoto.types";

export const UniformOptionPhoto = (props: UniformOptionPhotoProps) => {
  const { option } = props;
  const { caption, imagePath, imageAlt, imagePosition } = option;

  return (
    <Photo
      alt={imageAlt ?? ""}
      caption={caption}
      fallback={
        <div className={styles.fallback}>
          <Shirt aria-hidden="true" size={48} />
        </div>
      }
      position={imagePosition}
      ratio={PhotoRatio.Uniform}
      sizes="(max-width: 960px) 50vw, 200px"
      src={imagePath ? getImageUrl(imagePath) : null}
      srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
    />
  );
};
