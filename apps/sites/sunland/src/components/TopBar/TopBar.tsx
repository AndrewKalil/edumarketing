import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { PORTAL_LINKS_COPY, TOP_BAR_LOCATION } from "~constants/copy/shell";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./TopBar.module.scss";

// Not sticky: it scrolls away and the menu bar below stays.
export const TopBar = () => {
  const { phone, parentPortalUrl, teacherPortalUrl } = useSchool();
  const hasPortals = Boolean(parentPortalUrl || teacherPortalUrl);

  return (
    <div className={styles.bar}>
      <div className={`${ui.wrap} ${styles.row}`}>
        <span className={styles.location}>{TOP_BAR_LOCATION}</span>
        <nav aria-label="Quick links" className={hasPortals ? `${styles.links} ${styles.hasPortals}` : styles.links}>
          <Link to={AppRoute.Calendar} className={styles.regular}>Calendar</Link>
          <Link to={AppRoute.Resources} className={styles.regular}>Parent resources</Link>
          {parentPortalUrl && (
            <a href={parentPortalUrl} target="_blank" rel="noopener noreferrer">{PORTAL_LINKS_COPY.parent}</a>
          )}
          {teacherPortalUrl && (
            <a href={teacherPortalUrl} target="_blank" rel="noopener noreferrer">{PORTAL_LINKS_COPY.teacher}</a>
          )}
          {phone && <a href={`tel:${phone}`} className={styles.regular}>{phone}</a>}
        </nav>
      </div>
    </div>
  );
};
