import { AnnouncementPostKind, formatLongDate, getAnnouncementPostKind, toPlainText } from "@edumarketing/domain";
import cn from "classnames";
import { Link } from "react-router-dom";

import { SmartImage } from "~components";
import { AppRoute } from "~constants";
import { HERO_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import styles from "./HeroAnnouncementSlide.module.scss";
import type { HeroAnnouncementSlideProps } from "./HeroAnnouncementSlide.types";

// With a photo, the photo is the slide's background. Without one, the hero's own background shows.
export const HeroAnnouncementSlide = (props: HeroAnnouncementSlideProps) => {
  const { announcement, isActive, label } = props;
  const { title, bodyMd, publishAt, isPinned, imagePath, imageAlt, imagePosition } = announcement;
  const { timezone } = useSchool();
  const kind = getAnnouncementPostKind({ title, bodyMd }, Boolean(imagePath));
  const isPhotoOnly = kind === AnnouncementPostKind.PhotoOnly;
  const excerpt = bodyMd ? toPlainText(bodyMd) : "";

  return (
    <div
      aria-label={label}
      aria-roledescription="slide"
      className={cn(styles.slide, isActive && styles.active, imagePath ? styles.withPhoto : styles.plain)}
      inert={!isActive}
      role="group"
    >
      {imagePath && (
        <div className={cn(styles.photo, isPhotoOnly && styles.photoOnly)}>
          <div className={styles.frame}>
            <SmartImage
              alt={imageAlt ?? ""}
              key={imagePath}
              position={imagePosition}
              sizes="100vw"
              src={getImageUrl(imagePath)}
              srcSet={getImageSrcSet(imagePath)}
            />
          </div>
        </div>
      )}
      <div className={cn(ui.wrap, styles.inner, kind === AnnouncementPostKind.TextOnly && styles.centered)}>
        <div className={styles.copy}>
          {!isPhotoOnly && (
            <div className={styles.meta}>
              <span className={styles.chip}>{isPinned ? HERO_COPY.pinned : HERO_COPY.announcement}</span>
              <span>{formatLongDate(publishAt, timezone)}</span>
            </div>
          )}
          {title && <h2 className={styles.title}>{title}</h2>}
          {excerpt && <p className={styles.excerpt}>{excerpt}</p>}
          <Link className={styles.button} to={AppRoute.Announcements}>
            {HERO_COPY.button}
          </Link>
        </div>
      </div>
    </div>
  );
};
