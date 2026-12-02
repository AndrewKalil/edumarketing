import { Section } from "~components";
import { ANNOUNCEMENT_DETAIL_COPY } from "~constants/copy/announcements";
import ui from "~styles/ui.module.scss";

import styles from "./AnnouncementSkeleton.module.scss";

export const AnnouncementSkeleton = () => (
  <Section>
    <div aria-busy="true" className={ui.measure}>
      <span className={ui.visuallyHidden}>{ANNOUNCEMENT_DETAIL_COPY.loading}</span>
      <div className={styles.title} />
      <div className={styles.date} />
      <div className={styles.line} />
      <div className={styles.line} />
      <div className={styles.line} />
    </div>
  </Section>
);
