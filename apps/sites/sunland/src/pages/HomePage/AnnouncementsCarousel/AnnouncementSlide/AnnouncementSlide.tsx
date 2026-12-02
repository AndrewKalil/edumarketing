import { formatLongDate } from "@edumarketing/domain";
import { Link, generatePath } from "react-router-dom";

import { Photo, PhotoRatio } from "~components";
import { AppRoute } from "~constants";
import { useSchool } from "~providers";
import { getImageSrcSet, getImageUrl } from "~services";
import { toPlainText } from "~utils";

import styles from "./AnnouncementSlide.module.scss";
import type { AnnouncementSlideProps } from "./AnnouncementSlide.types";

export const AnnouncementSlide = (props: AnnouncementSlideProps) => {
  const { announcement } = props;
  const { slug, title, bodyMd, publishAt, imagePath, imageAlt, imagePosition } = announcement;
  const { timezone } = useSchool();

  return (
    <li className={styles.slide}>
      {imagePath && (
        <Photo
          alt={imageAlt ?? ""}
          className={styles.photo}
          position={imagePosition}
          ratio={PhotoRatio.Wide}
          sizes="360px"
          src={getImageUrl(imagePath)}
          srcSet={getImageSrcSet(imagePath)}
        />
      )}
      <p className={styles.date}>{formatLongDate(publishAt, timezone)}</p>
      <h3 className={styles.title}>
        <Link to={generatePath(AppRoute.AnnouncementDetail, { slug })}>{title}</Link>
      </h3>
      <p className={styles.excerpt}>{toPlainText(bodyMd)}</p>
    </li>
  );
};
