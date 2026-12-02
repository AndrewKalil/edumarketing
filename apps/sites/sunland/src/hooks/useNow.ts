import { useMemo } from "react";
import { useRouteLoaderData } from "react-router-dom";

import { ROOT_ROUTE_ID } from "~constants";
import type { PageData } from "~utils";

import { useIsHydrated } from "./useIsHydrated";

// The build time while hydrating (so the markup matches), the visitor's clock afterwards.
export const useNow = (): Date => {
  const isHydrated = useIsHydrated();
  const root = useRouteLoaderData<PageData<unknown> | null>(ROOT_ROUTE_ID);
  return useMemo(() => (isHydrated || !root ? new Date() : new Date(root.loadedAt)), [isHydrated, root]);
};
