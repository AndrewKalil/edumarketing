import cn from "classnames";
import { Link, useLocation } from "react-router-dom";

import { ACHIEVEMENTS_LINK, CONTACT_LINK } from "~constants";

import { DropdownPanel } from "./DropdownPanel";
import { useNavigationGroups } from "./NavMenu.hooks";
import styles from "./NavMenu.module.scss";

export const NavMenu = () => {
  const { pathname } = useLocation();
  const groups = useNavigationGroups();

  return (
    <ul className={styles.list}>
      {groups.map((group, index) => (
        <DropdownPanel
          group={group}
          isActive={group.paths.some((path) => pathname.startsWith(path))}
          isAlignedRight={index === groups.length - 1}
          key={group.id}
        />
      ))}
      <li>
        <Link
          aria-current={pathname === ACHIEVEMENTS_LINK.to ? "page" : undefined}
          className={cn(styles.link, pathname === ACHIEVEMENTS_LINK.to && styles.active)}
          to={ACHIEVEMENTS_LINK.to}
        >
          {ACHIEVEMENTS_LINK.label}
        </Link>
      </li>
      <li>
        <Link
          aria-current={pathname === CONTACT_LINK.to ? "page" : undefined}
          className={cn(styles.link, pathname === CONTACT_LINK.to && styles.active)}
          to={CONTACT_LINK.to}
        >
          {CONTACT_LINK.label}
        </Link>
      </li>
    </ul>
  );
};
