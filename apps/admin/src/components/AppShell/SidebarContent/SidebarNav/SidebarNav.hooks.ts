import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import type { RefObject } from "react";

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
