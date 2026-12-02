import type { RouteObject } from "react-router-dom";

import { AppRoute, ROOT_ROUTE_ID } from "~constants";
import { HomePage, PlaceholderPage, loadHomePage } from "~pages";
import { getSchool } from "~services";
import { createPageLoader } from "~utils";

import { App } from "./App";

const placeholder = (path: AppRoute, title: string): RouteObject => ({
  path,
  element: <PlaceholderPage />,
  handle: { title },
});

export const routes: RouteObject[] = [
  {
    id: ROOT_ROUTE_ID,
    path: AppRoute.Home,
    element: <App />,
    loader: createPageLoader(getSchool),
    hydrateFallbackElement: <></>,
    children: [
      { index: true, element: <HomePage />, loader: loadHomePage },
      placeholder(AppRoute.About, "About us"),
      placeholder(AppRoute.Academics, "Academics"),
      placeholder(AppRoute.Admissions, "Admissions"),
      placeholder(AppRoute.Athletics, "Athletics"),
      placeholder(AppRoute.Calendar, "Calendar"),
      placeholder(AppRoute.Resources, "Parent resources"),
      placeholder(AppRoute.Announcements, "Announcements"),
      placeholder(AppRoute.AnnouncementDetail, "Announcement"),
      placeholder(AppRoute.Contact, "Contact"),
    ],
  },
];

// Every page that is written to disk at build time.
export const PRERENDER_PATHS: string[] = [
  AppRoute.Home,
  AppRoute.About,
  AppRoute.Academics,
  AppRoute.Admissions,
  AppRoute.Athletics,
  AppRoute.Calendar,
  AppRoute.Resources,
  AppRoute.Announcements,
  AppRoute.Contact,
];
