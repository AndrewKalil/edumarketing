import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

import { ACHIEVEMENTS_LINK, ADMISSIONS_LINK, CONTACT_LINK } from "~constants";
import { MENU_BUTTON_LABEL } from "~constants/copy/shell";
import ui from "~styles/ui.module.scss";

import { useNavigationGroups } from "../NavMenu";
import { useMobileMenu } from "./MobileMenu.hooks";
import styles from "./MobileMenu.module.scss";

export const MobileMenu = () => {
  const groups = useNavigationGroups();
  const { menuRef, onPanelClickHandler } = useMobileMenu();

  return (
    <details className={styles.menu} ref={menuRef}>
      <summary className={styles.button}>
        <Menu aria-hidden="true" className={styles.openIcon} size={20} />
        <X aria-hidden="true" className={styles.closeIcon} size={20} />
        {MENU_BUTTON_LABEL}
      </summary>
      <div className={styles.panel} onClick={onPanelClickHandler}>
        <nav aria-label="Main menu" className={ui.wrap}>
          {groups.map((group) => (
            <details className={styles.group} key={group.id}>
              <summary className={styles.heading}>
                {group.label}
                <ChevronDown aria-hidden="true" className={styles.chevron} size={14} strokeWidth={3} />
              </summary>
              <ul className={styles.links}>
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          {[ACHIEVEMENTS_LINK, CONTACT_LINK, ADMISSIONS_LINK].map((link) => (
            <Link className={styles.single} key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </details>
  );
};
