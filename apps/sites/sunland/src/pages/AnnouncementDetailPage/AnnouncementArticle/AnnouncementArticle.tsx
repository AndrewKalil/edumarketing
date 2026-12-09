import { Link } from "react-router-dom";

import { PageHead, PostCard, Section } from "~components";
import { AppRoute } from "~constants";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import { Band, formatLongDateWithYear } from "~utils";

import styles from "./AnnouncementArticle.module.scss";
import type { AnnouncementArticleProps } from "./AnnouncementArticle.types";

// The same card as the feed, alone in its column. The page title is the headline, or the date.
export const AnnouncementArticle = (props: AnnouncementArticleProps) => {
  const { announcement } = props;
  const { title, publishAt } = announcement;
  const { timezone } = useSchool();
  const date = formatLongDateWithYear(publishAt, timezone);

  return (
    <>
      <PageHead
        current={title ?? `${ANNOUNCEMENTS_COPY.untitledPrefix} ${date}`}
        parents={[{ label: ANNOUNCEMENTS_COPY.title, to: AppRoute.Announcements }]}
        title={ANNOUNCEMENTS_COPY.title}
      />
      <Section band={Band.Grey} isAfterHead>
        <div className={styles.column}>
          <Link className={styles.back} to={AppRoute.Announcements}>
            {ANNOUNCEMENTS_COPY.back}
          </Link>
          <PostCard announcement={announcement} isDetail />
        </div>
      </Section>
    </>
  );
};
