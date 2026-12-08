import { SectionKey } from "@edumarketing/domain";

import type { SchoolScreenRoute } from "./AppRoutes.types";

// The single place that says who may open each school screen. Screens without a section or
// capability are open to every member (the dashboard is routed separately). Each screen's own
// ticket replaces its placeholder; the requirement stays here.
export const SCHOOL_SCREEN_ROUTES: SchoolScreenRoute[] = [];

// Academics groups its own sections and People, which keeps its own permission.
export const ACADEMICS_LAYOUT_SECTIONS: SectionKey[] = [SectionKey.Academics, SectionKey.People];
