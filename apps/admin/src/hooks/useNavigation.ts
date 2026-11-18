import { useMemo } from "react";
import { getLandingRoute, getNavigation } from "@edumarketing/domain";

import { NAVIGATION_ITEM_META } from "~constants";
import { useMembership } from "~providers";
import type { NavigationBadges, NavigationGroupView } from "~types";

// No badges until the messages ticket supplies counts.
const NO_BADGES: NavigationBadges = {};

export const useNavigation = () => {
  const { membership } = useMembership();

  return useMemo(() => {
    const { groups, isFlat } = getNavigation(membership);
    const groupViews: NavigationGroupView[] = groups.map((group) => ({
      ...group,
      items: group.items.map((item) => ({ ...item, ...NAVIGATION_ITEM_META[item.key] })),
    }));

    return {
      groups: groupViews,
      isFlat,
      badges: NO_BADGES,
      landingPath: NAVIGATION_ITEM_META[getLandingRoute(membership)].path,
    };
  }, [membership]);
};
