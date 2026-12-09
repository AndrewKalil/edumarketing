import { getPlainTextExcerpt } from "@edumarketing/domain";
import { Link, generatePath } from "react-router-dom";

import { SmartImage } from "~components";
import { AppRoute } from "~constants";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import { getImageUrl } from "~services";
import { formatShortDateWithYear } from "~utils";

import styles from "./AnnouncementItem.module.scss";
import type { AnnouncementItemProps } from "./AnnouncementItem.types";

export const AnnouncementItem = (props: AnnouncementItemProps) => {
  const { announcement } = props;
  const { slug, title, bodyMd, publishAt, isPinned, imagePath, imageAlt, imagePosition } = announcement;
  const { timezone } = useSchool();

  return (
    <li className={styles.item}>
      <div className={styles.text}>
        <span className={styles.date}>{formatShortDateWithYear(publishAt, timezone)}</span>
        {isPinned && <span className={styles.pinned}>{ANNOUNCEMENTS_COPY.pinned}</span>}
        <h2 className={styles.title}>
          <Link to={generatePath(AppRoute.AnnouncementDetail, { slug })}>{title}</Link>
        </h2>
        <p className={styles.excerpt}>{getPlainTextExcerpt(bodyMd ?? "")}</p>
      </div>
      {imagePath && (
        <div className={styles.thumbnail}>
          <SmartImage alt={imageAlt ?? ""} key={imagePath} position={imagePosition} src={getImageUrl(imagePath)} />
        </div>
      )}
    </li>
  );
};
