import { useEffect } from "react";

import {
  OPEN_OVERLAY_SELECTOR,
  SCROLL_LOCK_CHECK_DELAY_MS,
  SCROLL_LOCK_STYLE_PROPERTIES,
} from "./useScrollLockGuard.constants";

// antd locks page scroll with inline styles on <body> while a modal or drawer is open. Its unlock step sometimes skips
// the restore (a stateful /g regex in @rc-component/util's scrollLocker), leaving the page unscrollable. Closing then
// changes nothing on <body> except removing the overlay's node, so we watch body children as well as its style.
// Once no overlay is showing, the leftover lock is cleared.
export const useScrollLockGuard = () => {
  useEffect(() => {
    let timer: number | undefined;

    const releaseStaleLock = () => {
      if (document.querySelector(OPEN_OVERLAY_SELECTOR) !== null) return;
      SCROLL_LOCK_STYLE_PROPERTIES.forEach((property) => document.body.style.removeProperty(property));
    };

    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(releaseStaleLock, SCROLL_LOCK_CHECK_DELAY_MS);
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style", "class"], childList: true });

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
};
