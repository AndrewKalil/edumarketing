import { useEffect } from "react";

import { DESKTOP_MEDIA_QUERY } from "./useCloseAtDesktopWidth.constants";

// The menu drawer is hidden by CSS on wide screens. Close it properly so antd releases its scroll lock.
export const useCloseAtDesktopWidth = (onClose: () => void) => {
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onChangeHandler = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    query.addEventListener("change", onChangeHandler);
    return () => query.removeEventListener("change", onChangeHandler);
  }, [onClose]);
};
