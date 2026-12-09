import { AnnouncementPostKind, getAnnouncementPostKind } from "@edumarketing/domain";
import { Link, generatePath } from "react-router-dom";

import { AppRoute } from "~constants";

import { Markdown } from "../Markdown";
import styles from "./PostCard.module.scss";
import { PostCardActions } from "./PostCardActions";
import { PostCardHeader } from "./PostCardHeader";
import { PostCardLinks } from "./PostCardLinks";
import { PostCardMedia } from "./PostCardMedia";
import type { PostCardProps } from "./PostCard.types";

// One announcement as a post: header, headline, text, then photo, attachment or link.
// A photo-only post is just the header and the photo.
export const PostCard = (props: PostCardProps) => {
  const { announcement, isDetail = false } = props;
  const { slug, title, subtitle, bodyMd, publishAt, isPinned, imagePath, attachmentPath, linkUrl } = announcement;
  const kind = getAnnouncementPostKind({ title, bodyMd }, Boolean(imagePath));
  const isPhotoOnly = kind === AnnouncementPostKind.PhotoOnly;
  const hasLinks = Boolean(attachmentPath || linkUrl);

  return (
    <article className={styles.card}>
      <PostCardHeader isPinned={isPinned} publishAt={publishAt} />
      {!isPhotoOnly && (
        <div className={styles.body}>
          {title && (
            <h2 className={styles.title}>
              {isDetail ? title : <Link to={generatePath(AppRoute.AnnouncementDetail, { slug })}>{title}</Link>}
            </h2>
          )}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {bodyMd && <Markdown className={styles.text} text={bodyMd} />}
        </div>
      )}
      <PostCardMedia announcement={announcement} />
      {hasLinks && <PostCardLinks announcement={announcement} />}
      {!isPhotoOnly && <PostCardActions slug={slug} title={title} />}
    </article>
  );
};
