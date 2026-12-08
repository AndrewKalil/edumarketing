import { useCallback } from "react";
import cn from "classnames";
import { Link } from "react-router-dom";

import { NAVIGATION_ICON_SIZE, NAVIGATION_ICON_STROKE_WIDTH } from "~constants";

import { ARIA_CURRENT_PAGE } from "./SidebarNavItem.constants";
import styles from "./SidebarNavItem.module.scss";
import type { SidebarNavItemProps } from "./SidebarNavItem.types";

export const SidebarNavItem = (props: SidebarNavItemProps) => {
  const { item, isActive, badge, onNavigate } = props;
  const { path, label, icon: Icon } = item;

  const onClickHandler = useCallback(() => {
    onNavigate?.();
  }, [onNavigate]);

  return (
    <Link
      to={path}
      className={cn(styles.item, isActive && styles.active)}
      aria-current={isActive ? ARIA_CURRENT_PAGE : undefined}
      onClick={onClickHandler}
    >
      <Icon size={NAVIGATION_ICON_SIZE} strokeWidth={NAVIGATION_ICON_STROKE_WIDTH} aria-hidden />
      <span>{label}</span>
      {badge ? <span className={styles.badge}>{badge}</span> : null}
    </Link>
  );
};
