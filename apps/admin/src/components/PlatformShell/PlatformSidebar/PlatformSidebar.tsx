import { Link } from "react-router-dom";

import { SidebarNavItem } from "~components/AppShell/SidebarContent/SidebarNav/SidebarNavItem";
import { AppRoute } from "~constants";

import { PLATFORM_ROLE_LABEL, PLATFORM_SIDEBAR_COPY } from "./PlatformSidebar.constants";
import { usePlatformSidebar } from "./PlatformSidebar.hooks";
import styles from "./PlatformSidebar.module.scss";
import type { PlatformSidebarProps } from "./PlatformSidebar.types";

export const PlatformSidebar = (props: PlatformSidebarProps) => {
  const { onNavigate } = props;
  const { email, schoolsItem, isSchoolsActive, onSignOutClickHandler } = usePlatformSidebar();

  return (
    <div className={styles.content}>
      <header className={styles.brand}>
        <div className={styles.names}>
          <strong className={styles.name}>{PLATFORM_SIDEBAR_COPY.title}</strong>
          <small className={styles.subtitle}>{PLATFORM_SIDEBAR_COPY.subtitle}</small>
        </div>
      </header>
      <nav aria-label={PLATFORM_SIDEBAR_COPY.navLabel} className={styles.nav}>
        {schoolsItem ? <SidebarNavItem item={schoolsItem} isActive={isSchoolsActive} onNavigate={onNavigate} /> : null}
      </nav>
      <footer className={styles.footer}>
        <Link to={AppRoute.Root} className={styles.link} onClick={onNavigate}>
          {PLATFORM_SIDEBAR_COPY.openSchool}
        </Link>
        <div className={styles.who}>
          <span className={styles.email}>{email}</span>
          <span className={styles.role}>{PLATFORM_ROLE_LABEL}</span>
        </div>
        <button type="button" className={styles.signOut} onClick={onSignOutClickHandler}>
          {PLATFORM_SIDEBAR_COPY.signOut}
        </button>
      </footer>
    </div>
  );
};
