import { StrictMode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import { StaticRouterProvider, createStaticHandler, createStaticRouter } from "react-router-dom";

import { ROOT_ROUTE_ID } from "~constants";
import { getDocumentHead, renderDocumentHead } from "~providers";
import { createQueryClient, getRouteTitle } from "~utils";
import type { School } from "~services";
import type { RouteHandle } from "~types";
import type { PageData } from "~utils";

import { routes } from "./routes";

export { getPrerenderPaths } from "./routes";

const handler = createStaticHandler(routes);

// Any base works: only the path is matched.
const RENDER_ORIGIN = "http://prerender.local";

export const render = async (path: string) => {
  const context = await handler.query(new Request(new URL(path, RENDER_ORIGIN)));
  if (context instanceof Response) throw new Error(`Route ${path} answered with a redirect.`);
  const failure = Object.values(context.errors ?? {})[0];
  if (failure) throw failure;

  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <QueryClientProvider client={createQueryClient()}>
        <StaticRouterProvider context={context} hydrate={false} router={router} />
      </QueryClientProvider>
    </StrictMode>,
  );

  const school = (context.loaderData[ROOT_ROUTE_ID] as PageData<School>).data;
  const match = context.matches[context.matches.length - 1];
  const pageTitle = getRouteTitle({ handle: match.route.handle, data: context.loaderData[match.route.id] });
  const hydration = JSON.stringify({ loaderData: context.loaderData }).replace(/</g, "\\u003c");

  const { getSocialPreview } = (match.route.handle ?? {}) as RouteHandle;
  const social = getSocialPreview?.(context.loaderData[match.route.id], school);

  return {
    html,
    head: renderDocumentHead(getDocumentHead({ school, pageTitle, social })),
    hydration: `<script>window.__staticRouterHydrationData=${hydration}</script>`,
  };
};
