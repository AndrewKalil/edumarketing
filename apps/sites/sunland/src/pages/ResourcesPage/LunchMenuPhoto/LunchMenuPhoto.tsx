import { LUNCH_COPY } from "~constants/copy/resources";
import { getDocumentUrl } from "~services";

import styles from "./LunchMenuPhoto.module.scss";
import type { LunchMenuPhotoProps } from "./LunchMenuPhoto.types";

// The school's menu photo, shown while no week menu is posted. Click opens the full-size file.
export const LunchMenuPhoto = (props: LunchMenuPhotoProps) => {
  const { document } = props;

  return (
    <a
      aria-label={`${LUNCH_COPY.photoLinkLabel}: ${document.name}`}
      className={styles.link}
      href={getDocumentUrl(document.filePath)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <img alt={document.name} className={styles.image} loading="lazy" src={getDocumentUrl(document.filePath)} />
    </a>
  );
};
