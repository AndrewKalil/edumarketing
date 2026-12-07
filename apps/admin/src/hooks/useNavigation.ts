import { useMemo } from "react";
import { getLandingRoute, getNavigation } from "@edumarketing/domain";

import { NAVIGATION_ITEM_META, SchoolRoutePath } from "~constants";
import { useMembership } from "~providers";
import type { NavigationBadges, NavigationGroupView } from "~types";

import { useUnreadMessageCount } from "./useUnreadMessageCount";

export const useNavigation = () => {
  const { membership } = useMembership();
  const unreadMessageCount = useUnreadMessageCount();

  return useMemo(() => {
    const badges: NavigationBadges = unreadMessageCount ? { [SchoolRoutePath.Messages]: unreadMessageCount } : {};
    const { groups, isFlat } = getNavigation(membership);
    const groupViews: NavigationGroupView[] = groups.map((group) => ({
      ...group,
      items: group.items.map((item) => ({ ...item, ...NAVIGATION_ITEM_META[item.key] })),
    }));

    return {
      groups: groupViews,
      isFlat,
      badges,
      landingPath: NAVIGATION_ITEM_META[getLandingRoute(membership)].path,
    };
  }, [membership, unreadMessageCount]);
};
