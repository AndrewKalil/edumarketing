import { Markdown, PageHead, Photo, PhotoRatio, Section } from "~components";
import { AppRoute } from "~constants";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { formatLongDateWithYear } from "~utils";

import { AnnouncementLinks } from "../AnnouncementLinks";
import styles from "./AnnouncementArticle.module.scss";
import type { AnnouncementArticleProps } from "./AnnouncementArticle.types";

export const AnnouncementArticle = (props: AnnouncementArticleProps) => {
  const { announcement } = props;
  const { title, publishAt, bodyMd, imagePath, imageAlt, imagePosition } = announcement;
  const { timezone } = useSchool();

  return (
    <article>
      <PageHead
        lede={formatLongDateWithYear(publishAt, timezone)}
        parents={[{ label: ANNOUNCEMENTS_COPY.title, to: AppRoute.Announcements }]}
        title={title ?? ANNOUNCEMENTS_COPY.title}
      />
      {imagePath && (
        <div className={ui.wrap}>
          <Photo
            alt={imageAlt ?? ""}
            position={imagePosition}
            ratio={PhotoRatio.Hero}
            sizes="(max-width: 1240px) 100vw, 1144px"
            src={getImageUrl(imagePath)}
            srcSet={getImageSrcSet(imagePath)}
          />
        </div>
      )}
      <Section className={styles.body} isAfterHead={!imagePath}>
        <div className={ui.measure}>
          <Markdown text={bodyMd ?? ""} />
          <AnnouncementLinks announcement={announcement} />
        </div>
      </Section>
    </article>
  );
};
