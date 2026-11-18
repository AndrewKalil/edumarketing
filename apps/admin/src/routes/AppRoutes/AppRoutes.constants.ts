import { NAVIGATION_ITEMS, SchoolRoutePath } from "~constants";

// Every menu screen except the dashboard gets a placeholder until its own ticket replaces it.
// Replaced wholesale by the role-nav route table (ticket 04).
export const SCHOOL_PLACEHOLDER_SCREENS: { path: string; title: string }[] = [
  ...NAVIGATION_ITEMS.filter(
    (item) => !item.isPlatformOnly && item.path !== SchoolRoutePath.Dashboard,
  ).map((item) => ({ path: item.path, title: item.label })),
  { path: SchoolRoutePath.Profile, title: "Your profile" },
  { path: SchoolRoutePath.Review, title: "Review changes" },
];
