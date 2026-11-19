import { DraftBanners } from "~components/DraftBanners";
import { LostLockModal } from "~components/LostLockModal";

import { MAIN_CONTENT_ID } from "./AppShell.constants";
import { useAppShell } from "./AppShell.hooks";
import styles from "./AppShell.module.scss";
import { MobileDrawer } from "./MobileDrawer";
import { SidebarContent } from "./SidebarContent";
import { TopBar } from "./TopBar";
import type { AppShellProps } from "./AppShell.types";

// The frame around every school screen. At ≤960px the drawer replaces the sidebar (CSS only).
export const AppShell = (props: AppShellProps) => {
  const { children } = props;
  const { isDrawerOpen, onOpenDrawerHandler, onCloseDrawerHandler } = useAppShell();

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <SidebarContent />
      </aside>
      <div className={styles.main}>
        <TopBar onOpenMenu={onOpenDrawerHandler} />
        <main id={MAIN_CONTENT_ID} className={styles.content}>
          <DraftBanners />
          {children}
        </main>
        <LostLockModal />
      </div>
      <MobileDrawer isOpen={isDrawerOpen} onClose={onCloseDrawerHandler} />
    </div>
  );
};
