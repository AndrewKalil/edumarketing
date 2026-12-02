import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { ABOUT_TAB_PARAM } from "../AboutPage.constants";
import { parseAboutTab } from "../AboutPage.utils";

// The open tab is URL state, so it survives a reload and can be linked to.
export const useAboutTab = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const onTabChangeHandler = useCallback(
    (tab: string) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set(ABOUT_TAB_PARAM, tab);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return {
    activeTab: parseAboutTab(searchParams.get(ABOUT_TAB_PARAM)),
    onTabChangeHandler,
  };
};
