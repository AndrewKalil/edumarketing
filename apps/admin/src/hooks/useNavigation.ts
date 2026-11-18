import { useMemo } from "react";

import { NAVIGATION_GROUP_LABELS, NAVIGATION_ITEMS } from "~constants";
import { useMembership } from "~providers";
import type { NavigationBadges, NavigationGroupView } from "~types";

// Stub until the role-nav and messages tickets: no badges yet, no per-section filtering.
const NO_BADGES: NavigationBadges = {};

export const useNavigation = () => {
  const { membership } = useMembership();
  const { isPlatformAdmin } = membership;

  const groups = useMemo(() => {
    const visibleItems = NAVIGATION_ITEMS.filter((item) => !item.isPlatformOnly || isPlatformAdmin);
    const groupViews: NavigationGroupView[] = [];

    visibleItems.forEach((item) => {
      const existingGroup = groupViews.find((groupView) => groupView.group === item.group);
      if (existingGroup) {
        existingGroup.items.push(item);
        return;
      }
      groupViews.push({ group: item.group, label: NAVIGATION_GROUP_LABELS[item.group], items: [item] });
    });

    return groupViews;
  }, [isPlatformAdmin]);

  return { groups, badges: NO_BADGES };
};
