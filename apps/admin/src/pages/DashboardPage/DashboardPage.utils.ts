import type { SectionKey } from "@edumarketing/domain";

import { NAVIGATION_ITEMS, SchoolRoutePath } from "~constants";

import type { SectionLink } from "./DashboardPage.types";

const SCHOOL_ROUTE_PATHS: SchoolRoutePath[] = Object.values(SchoolRoutePath);

// Menu entry (label, icon, route) for each section, in the order given.
export const getSectionLinks = (sections: SectionKey[]): SectionLink[] =>
  sections.flatMap((section) => {
    const item = NAVIGATION_ITEMS.find((candidate) => candidate.key === section);
    if (!item) return [];
    const path = SCHOOL_ROUTE_PATHS.find((candidate) => candidate === item.path);
    return path ? [{ key: section, label: item.label, path, icon: item.icon }] : [];
  });
