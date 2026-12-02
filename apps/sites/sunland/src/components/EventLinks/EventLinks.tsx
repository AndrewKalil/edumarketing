import { Link } from "react-router-dom";

import { EVENT_COPY } from "~constants/copy/events";
import { getDocumentUrl } from "~services";

import styles from "./EventLinks.module.scss";
import { getTeamLink } from "./EventLinks.utils";
import type { EventLinksProps } from "./EventLinks.types";

// Whatever an event points to: its team, a web address and a document.
export const EventLinks = (props: EventLinksProps) => {
  const { event } = props;
  const { linkUrl, linkLabel, documentPath } = event;
  const teamLink = getTeamLink(event);

  return (
    <>
      {teamLink && (
        <Link
          aria-label={`${EVENT_COPY.teamLinkNamePrefix} ${teamLink.teamName} ${EVENT_COPY.teamLinkNameSuffix}`}
          className={styles.link}
          to={teamLink.path}
        >
          {EVENT_COPY.teamLink}
        </Link>
      )}
      {linkUrl && (
        <a className={styles.link} href={linkUrl} rel="noopener noreferrer">
          {linkLabel ?? EVENT_COPY.linkFallback}
        </a>
      )}
      {documentPath && (
        <a className={styles.link} href={getDocumentUrl(documentPath)} rel="noopener" target="_blank">
          {EVENT_COPY.document}
        </a>
      )}
    </>
  );
};
