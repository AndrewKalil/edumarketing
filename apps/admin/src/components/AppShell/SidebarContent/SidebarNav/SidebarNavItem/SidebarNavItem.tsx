import { useCallback } from "react";
import cn from "classnames";
import { NavLink } from "react-router-dom";

import { NAVIGATION_ICON_SIZE, NAVIGATION_ICON_STROKE_WIDTH } from "~constants";

import styles from "./SidebarNavItem.module.scss";
import type { SidebarNavItemProps } from "./SidebarNavItem.types";

export const SidebarNavItem = (props: SidebarNavItemProps) => {
  const { item, badge, onNavigate } = props;
  const { path, label, icon: Icon } = item;

  const getClassNameHandler = useCallback(
    (state: { isActive: boolean }) => cn(styles.item, state.isActive && styles.active),
    [],
  );

  const onClickHandler = useCallback(() => {
    onNavigate?.();
  }, [onNavigate]);

  return (
    <NavLink to={path} className={getClassNameHandler} onClick={onClickHandler}>
      <Icon size={NAVIGATION_ICON_SIZE} strokeWidth={NAVIGATION_ICON_STROKE_WIDTH} aria-hidden />
      <span>{label}</span>
      {badge ? <span className={styles.badge}>{badge}</span> : null}
    </NavLink>
  );
};
