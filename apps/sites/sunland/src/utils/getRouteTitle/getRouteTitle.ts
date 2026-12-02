import type { RouteHandle } from "~types";

import type { RouteTitleInput } from "./getRouteTitle.types";

// The browser tab title of the matched page.
export const getRouteTitle = (input: RouteTitleInput): string | undefined => {
  const { handle, data } = input;
  const route = handle as RouteHandle | undefined;
  return route?.getTitle?.(data) ?? route?.title;
};
