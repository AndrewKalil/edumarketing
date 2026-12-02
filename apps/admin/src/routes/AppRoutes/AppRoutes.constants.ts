import { Capability } from "@edumarketing/domain";

import { SchoolRoutePath } from "~constants";

import type { SchoolScreenRoute } from "./AppRoutes.types";

// The single place that says who may open each school screen. Screens without a section or
// capability are open to every member (the dashboard is routed separately). Each screen's own
// ticket replaces its placeholder; the requirement stays here.
export const SCHOOL_SCREEN_ROUTES: SchoolScreenRoute[] = [
  { path: SchoolRoutePath.Messages, title: "Messages", capability: Capability.SeeMessages },
  { path: SchoolRoutePath.Users, title: "Users", capability: Capability.ManageUsers },
  { path: SchoolRoutePath.Activity, title: "Activity" },
  { path: SchoolRoutePath.Profile, title: "Your profile" },
];
