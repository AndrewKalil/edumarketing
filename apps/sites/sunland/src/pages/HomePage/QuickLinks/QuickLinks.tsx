import { Link } from "react-router-dom";

import { QUICK_LINKS_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./QuickLinks.module.scss";
import { getQuickLinks } from "./QuickLinks.utils";

export const QuickLinks = () => {
  const school = useSchool();

  return (
    <div className={ui.wrap}>
      <nav aria-label={QUICK_LINKS_COPY.label} className={styles.tiles}>
        {getQuickLinks(school).map((link) => (
          <Link className={styles.link} key={link.to} to={link.to}>
            <b className={styles.title}>{link.title}</b>
            {link.detail && <span className={styles.detail}>{link.detail}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
};
