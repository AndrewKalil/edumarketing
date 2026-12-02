import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import type { MouseEvent } from "react";

// The menu is a native <details>; script only closes it once a link is chosen.
export const useMobileMenu = () => {
  const { key: locationKey } = useLocation();
  const menuRef = useRef<HTMLDetailsElement>(null);

  const close = useCallback(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, []);

  const onPanelClickHandler = useCallback(
    (event: MouseEvent) => {
      if ((event.target as Element).closest("a")) close();
    },
    [close],
  );

  useEffect(close, [close, locationKey]);

  return { menuRef, onPanelClickHandler };
};
