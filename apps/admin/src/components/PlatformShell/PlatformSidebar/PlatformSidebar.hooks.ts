import { useCallback } from "react";
import { NavigationScreen } from "@edumarketing/domain";
import { useLocation } from "react-router-dom";

import { NAVIGATION_ITEMS } from "~constants";
import { useSession } from "~providers";
import { isNavigationPathActive } from "~utils";

export const usePlatformSidebar = () => {
  const { user, onSignOutHandler } = useSession();
  const { pathname } = useLocation();
  const schoolsItem = NAVIGATION_ITEMS.find((item) => item.key === NavigationScreen.PlatformSchools);
  const isSchoolsActive = schoolsItem ? isNavigationPathActive(pathname, schoolsItem.path) : false;

  const onSignOutClickHandler = useCallback(() => {
    void onSignOutHandler();
  }, [onSignOutHandler]);

  return { email: user?.email ?? "", schoolsItem, isSchoolsActive, onSignOutClickHandler };
};
