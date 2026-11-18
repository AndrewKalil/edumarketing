import cn from "classnames";

import styles from "./SidebarContent.module.scss";
import { SidebarFooter } from "./SidebarFooter";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarNav } from "./SidebarNav";
import type { SidebarContentProps } from "./SidebarContent.types";

// Three stacked regions (design §7.1): header pinned, menu the only scroller, footer pinned.
// Shared by the desktop sidebar and the mobile drawer.
export const SidebarContent = (props: SidebarContentProps) => {
  const { onNavigate, onClose, className } = props;

  return (
    <div className={cn(styles.content, className)}>
      <SidebarHeader onClose={onClose} />
      <SidebarNav onNavigate={onNavigate} />
      <SidebarFooter />
    </div>
  );
};
