import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import type { RefObject } from "react";

import { isNavigationPathActive } from "~utils";
import type { NavigationGroupView } from "~types";

import { ACTIVE_ITEM_SELECTOR, SCROLL_EDGE_TOLERANCE_PX } from "./SidebarNav.constants";

// Toggles the soft top/bottom shadows depending on whether the menu can scroll further each way.
export const useScrollShadows = () => {
  const scrollRef = useRef<HTMLElement>(null);
  const [hasTopShadow, setHasTopShadow] = useState(false);
  const [hasBottomShadow, setHasBottomShadow] = useState(false);

  const onScrollHandler = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;
    const { scrollTop, scrollHeight, clientHeight } = element;
    setHasTopShadow(scrollTop > SCROLL_EDGE_TOLERANCE_PX);
    setHasBottomShadow(scrollTop + clientHeight < scrollHeight - SCROLL_EDGE_TOLERANCE_PX);
  }, []);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return undefined;
    onScrollHandler();
    const observer = new ResizeObserver(onScrollHandler);
    observer.observe(element);
    return () => observer.disconnect();
  }, [onScrollHandler]);

  return { scrollRef, hasTopShadow, hasBottomShadow, onScrollHandler };
};

// Keeps the current page's item visible after a load or navigation deep in a long menu.
export const useActiveItemIntoView = (scrollRef: RefObject<HTMLElement | null>) => {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollRef.current?.querySelector(ACTIVE_ITEM_SELECTOR)?.scrollIntoView({ block: "nearest" });
  }, [pathname, scrollRef]);
};

// The longest menu path the page sits under, so People (academics/people) wins over Academics there.
export const useActiveNavigationPath = (groups: NavigationGroupView[]): string | null => {
  const { pathname } = useLocation();

  return useMemo(() => {
    const matches = groups
      .flatMap((group) => group.items.map((item) => item.path))
      .filter((path) => isNavigationPathActive(pathname, path))
      .sort((first, second) => second.length - first.length);
    return matches[0] ?? null;
  }, [groups, pathname]);
};
