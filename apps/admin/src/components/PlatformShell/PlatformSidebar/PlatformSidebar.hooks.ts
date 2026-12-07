import { useCallback } from "react";
import { NavigationScreen } from "@edumarketing/domain";

import { NAVIGATION_ITEMS } from "~constants";
import { useSession } from "~providers";

export const usePlatformSidebar = () => {
  const { user, onSignOutHandler } = useSession();
  const schoolsItem = NAVIGATION_ITEMS.find((item) => item.key === NavigationScreen.PlatformSchools);

  const onSignOutClickHandler = useCallback(() => {
    void onSignOutHandler();
  }, [onSignOutHandler]);

  return { email: user?.email ?? "", schoolsItem, onSignOutClickHandler };
};
