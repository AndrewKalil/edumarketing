import { Drawer } from "antd";

import { SidebarContent } from "../SidebarContent";
import { MOBILE_DRAWER_WIDTH } from "./MobileDrawer.constants";
import styles from "./MobileDrawer.module.scss";
import type { MobileDrawerProps } from "./MobileDrawer.types";

// antd Drawer supplies the focus trap, Esc to close and focus return to the menu button.
export const MobileDrawer = (props: MobileDrawerProps) => {
  const { isOpen, onClose } = props;

  return (
    <Drawer
      open={isOpen}
      placement="left"
      size={MOBILE_DRAWER_WIDTH}
      closable={false}
      className={styles.drawer}
      onClose={onClose}
    >
      <SidebarContent onNavigate={onClose} onClose={onClose} />
    </Drawer>
  );
};
