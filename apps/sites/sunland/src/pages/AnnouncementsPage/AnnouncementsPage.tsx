import { EmptyNote, PageHead, PostCard, Section } from "~components";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { useAnnouncementsPage } from "./AnnouncementsPage.hooks";
import styles from "./AnnouncementsPage.module.scss";

export const AnnouncementsPage = () => {
  const { name, facebookUrl } = useSchool();
  const { items, hasMore, sentinelRef, onShowMoreHandler } = useAnnouncementsPage();

  return (
    <>
      <PageHead
        current={ANNOUNCEMENTS_COPY.title}
        lede={`${ANNOUNCEMENTS_COPY.ledePrefix} ${name}.`}
        title={ANNOUNCEMENTS_COPY.title}
      />
      <Section band={Band.Grey} isAfterHead>
        {items.length > 0 ? (
          <div className={styles.column}>
            <ul aria-label={ANNOUNCEMENTS_COPY.feedLabel} className={styles.list}>
              {items.map((announcement) => (
                <li key={announcement.id}>
                  <PostCard announcement={announcement} />
                </li>
              ))}
            </ul>
            {hasMore && (
              <>
                <div aria-hidden="true" ref={sentinelRef} />
                <button className={`${ui.button} ${ui.buttonLine} ${styles.more}`} onClick={onShowMoreHandler} type="button">
                  {ANNOUNCEMENTS_COPY.showOlder}
                </button>
              </>
            )}
          </div>
        ) : (
          <EmptyNote
            text={facebookUrl ? ANNOUNCEMENTS_COPY.emptyTextWithFacebook : ANNOUNCEMENTS_COPY.emptyText}
            title={ANNOUNCEMENTS_COPY.emptyTitle}
          >
            {facebookUrl && (
              <a className={ui.more} href={facebookUrl} rel="noreferrer" target="_blank">
                {ANNOUNCEMENTS_COPY.facebook}
              </a>
            )}
          </EmptyNote>
        )}
      </Section>
    </>
  );
};
