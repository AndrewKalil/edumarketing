import { useLocation } from "react-router-dom";

import { useIsHydrated } from "~hooks";

// The element the address points at. Pre-rendered markup has none, so hydration waits.
export const useTargetedAnchor = (): string => {
  const { hash } = useLocation();
  const isHydrated = useIsHydrated();
  return isHydrated ? hash.slice(1) : "";
};
