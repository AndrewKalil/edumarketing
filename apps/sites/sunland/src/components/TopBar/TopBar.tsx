import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { TOP_BAR_LOCATION } from "~constants/copy/shell";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./TopBar.module.scss";

// Not sticky: it scrolls away and the menu bar below stays.
export const TopBar = () => {
  const { phone } = useSchool();

  return (
    <div className={styles.bar}>
      <div className={`${ui.wrap} ${styles.row}`}>
        <span className={styles.location}>{TOP_BAR_LOCATION}</span>
        <nav aria-label="Quick links" className={styles.links}>
          <Link to={AppRoute.Calendar}>Calendar</Link>
          <Link to={AppRoute.Resources}>Parent resources</Link>
          {phone && <a href={`tel:${phone}`}>{phone}</a>}
        </nav>
      </div>
    </div>
  );
};
