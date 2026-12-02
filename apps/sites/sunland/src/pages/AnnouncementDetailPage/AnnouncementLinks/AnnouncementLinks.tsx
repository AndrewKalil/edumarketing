import { DownloadLink } from "~components";
import { ANNOUNCEMENT_DETAIL_COPY } from "~constants/copy/announcements";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import styles from "./AnnouncementLinks.module.scss";
import { getAttachmentLabel } from "./AnnouncementLinks.utils";
import type { AnnouncementLinksProps } from "./AnnouncementLinks.types";

export const AnnouncementLinks = (props: AnnouncementLinksProps) => {
  const { announcement } = props;
  const { attachmentPath, attachmentSizeBytes, linkUrl } = announcement;

  return (
    <div className={styles.links}>
      {attachmentPath && (
        <p>
          <DownloadLink href={getDocumentUrl(attachmentPath)} label={getAttachmentLabel(attachmentSizeBytes)} />
        </p>
      )}
      {linkUrl && (
        <p>
          <a className={ui.more} href={linkUrl} rel="noopener noreferrer">
            {ANNOUNCEMENT_DETAIL_COPY.more}
          </a>
        </p>
      )}
    </div>
  );
};
