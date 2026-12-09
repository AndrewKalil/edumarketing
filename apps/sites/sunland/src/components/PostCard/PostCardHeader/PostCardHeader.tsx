import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import { getImageUrl } from "~services";
import { formatShortDateWithYear } from "~utils";

import styles from "./PostCardHeader.module.scss";
import type { PostCardHeaderProps } from "./PostCardHeader.types";

export const PostCardHeader = (props: PostCardHeaderProps) => {
  const { isPinned, publishAt } = props;
  const { name, crestPath, timezone } = useSchool();

  return (
    <header className={styles.header}>
      {crestPath && <img alt="" className={styles.crest} height={40} src={getImageUrl(crestPath)} width={40} />}
      <div className={styles.who}>
        <span className={styles.name}>{name}</span>
        <time className={styles.date} dateTime={publishAt}>
          {formatShortDateWithYear(publishAt, timezone)}
        </time>
      </div>
      {isPinned && <span className={styles.chip}>{ANNOUNCEMENTS_COPY.pinned}</span>}
    </header>
  );
};
