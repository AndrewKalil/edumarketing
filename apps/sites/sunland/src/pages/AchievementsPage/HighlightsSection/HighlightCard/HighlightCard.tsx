import { Photo, PhotoRatio } from "~components";
import { LEDGER_COPY } from "~constants/copy/achievements";
import { getImageSrcSet, getImageUrl } from "~services";

import styles from "./HighlightCard.module.scss";
import type { HighlightCardProps } from "./HighlightCard.types";

export const HighlightCard = (props: HighlightCardProps) => {
  const { highlight } = props;
  const { title, description, yearLabel, imagePath, imageAlt, imagePosition } = highlight;

  return (
    <li className={styles.card}>
      <Photo
        alt={imageAlt ?? ""}
        position={imagePosition}
        ratio={PhotoRatio.Wide}
        sizes="(max-width: 960px) 100vw, 370px"
        src={imagePath ? getImageUrl(imagePath) : null}
        srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
      />
      <p className={styles.kind}>{LEDGER_COPY.highlightKind(yearLabel)}</p>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
    </li>
  );
};
