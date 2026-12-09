import { ANNOUNCEMENT_DETAIL_COPY } from "~constants/copy/announcements";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { DownloadLink } from "../../DownloadLink";
import styles from "./PostCardLinks.module.scss";
import { getAttachmentLabel } from "./PostCardLinks.utils";
import type { PostCardLinksProps } from "./PostCardLinks.types";

export const PostCardLinks = (props: PostCardLinksProps) => {
  const { announcement } = props;
  const { attachmentPath, attachmentSizeBytes, linkUrl } = announcement;

  return (
    <div className={styles.links}>
      {attachmentPath && (
        <DownloadLink href={getDocumentUrl(attachmentPath)} label={getAttachmentLabel(attachmentSizeBytes)} />
      )}
      {linkUrl && (
        <a className={ui.more} href={linkUrl} rel="noopener noreferrer">
          {ANNOUNCEMENT_DETAIL_COPY.more}
        </a>
      )}
    </div>
  );
};
