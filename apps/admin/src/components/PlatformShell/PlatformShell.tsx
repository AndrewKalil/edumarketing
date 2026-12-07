import { Drawer } from "antd";

import { PLATFORM_DRAWER_WIDTH, PLATFORM_MAIN_CONTENT_ID } from "./PlatformShell.constants";
import { usePlatformShell } from "./PlatformShell.hooks";
import styles from "./PlatformShell.module.scss";
import { PlatformSidebar } from "./PlatformSidebar";
import { PlatformTopBar } from "./PlatformTopBar";
import type { PlatformShellProps } from "./PlatformShell.types";

// The frame around the platform screens. No school is selected here, so there is no draft, lock or school switcher.
export const PlatformShell = (props: PlatformShellProps) => {
  const { children } = props;
  const { isDrawerOpen, onOpenDrawerHandler, onCloseDrawerHandler } = usePlatformShell();

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <PlatformSidebar />
      </aside>
      <div className={styles.main}>
        <PlatformTopBar onOpenMenu={onOpenDrawerHandler} />
        <main id={PLATFORM_MAIN_CONTENT_ID} className={styles.content}>
          {children}
        </main>
      </div>
      <Drawer
        open={isDrawerOpen}
        placement="left"
        size={PLATFORM_DRAWER_WIDTH}
        closable={false}
        styles={{ body: { padding: 0 } }}
        onClose={onCloseDrawerHandler}
      >
        <PlatformSidebar onNavigate={onCloseDrawerHandler} />
      </Drawer>
    </div>
  );
};
