import cn from "classnames";

import { SmartImage } from "../SmartImage";
import { PHOTO_RATIO_CLASSES } from "./Photo.constants";
import styles from "./Photo.module.scss";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import type { PhotoProps } from "./Photo.types";

export const Photo = (props: PhotoProps) => {
  const { ratio, src, alt, srcSet, sizes, position, caption, fallback, className } = props;

  return (
    <figure className={cn(styles.figure, className)}>
      <div className={cn(styles.frame, PHOTO_RATIO_CLASSES[ratio])}>
        {src ? (
          <SmartImage
            alt={alt}
            fallback={fallback ?? <PhotoPlaceholder />}
            key={src}
            position={position}
            sizes={sizes}
            src={src}
            srcSet={srcSet}
          />
        ) : (
          (fallback ?? <PhotoPlaceholder />)
        )}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
};
