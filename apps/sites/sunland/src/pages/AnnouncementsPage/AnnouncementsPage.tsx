import { EmptyNote, PageHead, Section } from "~components";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { AnnouncementItem } from "./AnnouncementItem";
import { useAnnouncementsPage } from "./AnnouncementsPage.hooks";
import styles from "./AnnouncementsPage.module.scss";
import { Pagination } from "./Pagination";

export const AnnouncementsPage = () => {
  const { name, facebookUrl } = useSchool();
  const { items, page, pageCount } = useAnnouncementsPage();

  return (
    <>
      <PageHead
        current={ANNOUNCEMENTS_COPY.title}
        lede={`${ANNOUNCEMENTS_COPY.ledePrefix} ${name}.`}
        title={ANNOUNCEMENTS_COPY.title}
      />
      <Section isAfterHead>
        {items.length > 0 ? (
          <div className={ui.measure}>
            <ul className={styles.list}>
              {items.map((announcement) => (
                <AnnouncementItem announcement={announcement} key={announcement.id} />
              ))}
            </ul>
            {pageCount > 1 && <Pagination page={page} pageCount={pageCount} />}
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
