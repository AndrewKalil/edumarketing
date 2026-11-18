import { Capability, SectionKey } from "@edumarketing/domain";

import { SchoolRoutePath } from "~constants";

import type { SchoolScreenRoute } from "./AppRoutes.types";

// The single place that says who may open each school screen. Screens without a section or
// capability are open to every member (the dashboard is routed separately). Each screen's own
// ticket replaces its placeholder; the requirement stays here.
export const SCHOOL_SCREEN_ROUTES: SchoolScreenRoute[] = [
  { path: SchoolRoutePath.Announcements, title: "Announcements", section: SectionKey.Announcements },
  { path: SchoolRoutePath.Events, title: "Events", section: SectionKey.Events },
  { path: SchoolRoutePath.TermDates, title: "Term dates", section: SectionKey.Terms },
  { path: SchoolRoutePath.Lunch, title: "Lunch menus", section: SectionKey.Lunch },
  { path: SchoolRoutePath.Documents, title: "Documents", section: SectionKey.Documents },
  { path: SchoolRoutePath.Uniforms, title: "Uniforms", section: SectionKey.Uniforms },
  { path: SchoolRoutePath.People, title: "People", section: SectionKey.People },
  { path: SchoolRoutePath.Athletics, title: "Athletics", section: SectionKey.Athletics },
  { path: SchoolRoutePath.Admissions, title: "Admissions", section: SectionKey.Admissions },
  { path: SchoolRoutePath.Academics, title: "Academics", section: SectionKey.Academics },
  { path: SchoolRoutePath.About, title: "About", section: SectionKey.About },
  { path: SchoolRoutePath.PageText, title: "Page text", section: SectionKey.Pages },
  { path: SchoolRoutePath.Messages, title: "Messages", capability: Capability.SeeMessages },
  { path: SchoolRoutePath.Users, title: "Users", capability: Capability.ManageUsers },
  { path: SchoolRoutePath.Settings, title: "Settings", capability: Capability.ManageSettings },
  { path: SchoolRoutePath.Activity, title: "Activity" },
  { path: SchoolRoutePath.Profile, title: "Your profile" },
  { path: SchoolRoutePath.Review, title: "Review changes" },
];
