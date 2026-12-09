import { getImageSrcSet, getImageUrl } from "~services";

import { SmartImage } from "../../SmartImage";
import styles from "./PostCardMedia.module.scss";
import type { PostCardMediaProps } from "./PostCardMedia.types";

// The photo at the full width of the card.
export const PostCardMedia = (props: PostCardMediaProps) => {
  const { announcement } = props;
  const { imagePath, imageAlt, imagePosition } = announcement;

  if (!imagePath) return null;

  return (
    <figure className={styles.media}>
      <div className={styles.frame}>
        <SmartImage
          alt={imageAlt ?? ""}
          key={imagePath}
          position={imagePosition}
          sizes="(min-width: 720px) 680px, 100vw"
          src={getImageUrl(imagePath)}
          srcSet={getImageSrcSet(imagePath)}
        />
      </div>
    </figure>
  );
};
