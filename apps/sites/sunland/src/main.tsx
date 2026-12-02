import "./styles/globals.scss";

import { StrictMode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { createRoot, hydrateRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { createQueryClient } from "~utils";

import { routes } from "./routes";

const container = document.getElementById("root")!;
// Only take over pre-rendered markup that was built for this address.
const isPrerendered = container.dataset.path === (window.location.pathname.replace(/(.)\/$/, "$1") || "/");
if (!isPrerendered) {
  delete (window as { __staticRouterHydrationData?: unknown }).__staticRouterHydrationData;
  container.innerHTML = "";
}

const app = (
  <StrictMode>
    <QueryClientProvider client={createQueryClient()}>
      <RouterProvider router={createBrowserRouter(routes)} />
    </QueryClientProvider>
  </StrictMode>
);

if (isPrerendered) hydrateRoot(container, app);
else createRoot(container).render(app);
