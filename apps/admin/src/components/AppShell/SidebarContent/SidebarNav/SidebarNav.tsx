import cn from "classnames";

import { useNavigation } from "~hooks";

import { NAVIGATION_ARIA_LABEL } from "./SidebarNav.constants";
import { useActiveItemIntoView, useActiveNavigationPath, useScrollShadows } from "./SidebarNav.hooks";
import styles from "./SidebarNav.module.scss";
import { SidebarNavItem } from "./SidebarNavItem";
import type { SidebarNavProps } from "./SidebarNav.types";

export const SidebarNav = (props: SidebarNavProps) => {
  const { onNavigate } = props;
  const { groups, isFlat, badges } = useNavigation();
  const { scrollRef, hasTopShadow, hasBottomShadow, onScrollHandler } = useScrollShadows();
  useActiveItemIntoView(scrollRef);
  const activePath = useActiveNavigationPath(groups);

  return (
    <div
      className={cn(
        styles.wrapper,
        hasTopShadow && styles.shadowTop,
        hasBottomShadow && styles.shadowBottom,
      )}
    >
      <nav
        ref={scrollRef}
        aria-label={NAVIGATION_ARIA_LABEL}
        className={styles.nav}
        onScroll={onScrollHandler}
      >
        {groups.map((group) => (
          <div key={group.group} role="group" aria-label={isFlat ? NAVIGATION_ARIA_LABEL : group.label}>
            {!isFlat && (
              <p className={styles.groupLabel} aria-hidden>
                {group.label}
              </p>
            )}
            {group.items.map((item) => (
              <SidebarNavItem
                key={item.path}
                item={item}
                isActive={item.path === activePath}
                badge={badges[item.path]}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>
    </div>
  );
};
