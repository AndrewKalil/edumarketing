import { DocumentType } from "@edumarketing/domain";

import { AcademicsSectionId } from "./academics";
import { AppRoute } from "./routes";
import type { NavGroup, NavLinkItem, NavigationGroupsParams } from "./navigation.types";

// This site's menu (design spec 3.2 to 3.4). The athletics group is named after the school's own brand;
// the academics links start with the school's divisions.
export const getNavigationGroups = (params: NavigationGroupsParams): NavGroup[] => {
  const { athleticsLabel, divisionLinks, hasJoinSection, hasBookLists, hasHandbooks, hasMinistry } = params;
  return [
  {
    id: "about",
    label: "About us",
    to: AppRoute.About,
    paths: [AppRoute.About, AppRoute.Teachers],
    links: [
      { label: "Why Sunland", to: `${AppRoute.About}#why` },
      ...(hasMinistry ? [{ label: "Founders", to: `${AppRoute.About}#ministry` }] : []),
      { label: "Leadership", to: `${AppRoute.About}#leadership` },
      { label: "Teachers", to: AppRoute.Teachers },
      { label: "Our history", to: `${AppRoute.About}#history` },
      { label: "Principles", to: `${AppRoute.About}#principles` },
    ],
  },
  {
    id: "academics",
    label: "Academics",
    to: AppRoute.Academics,
    paths: [AppRoute.Academics],
    links: [
      ...divisionLinks,
      { label: "Courses", to: AppRoute.Courses },
      { label: "The school day", to: `${AppRoute.Academics}#${AcademicsSectionId.Day}` },
    ],
  },
  {
    id: "athletics",
    label: athleticsLabel,
    to: AppRoute.Athletics,
    paths: [AppRoute.Athletics],
    links: [
      { label: "Teams", to: `${AppRoute.Athletics}#teams` },
      { label: "Honours", to: `${AppRoute.Athletics}#honours` },
      ...(hasJoinSection ? [{ label: "Joining a team", to: `${AppRoute.Athletics}#join` }] : []),
    ],
  },
  {
    id: "events",
    label: "Events",
    to: AppRoute.Calendar,
    paths: [AppRoute.Calendar, AppRoute.Announcements],
    links: [
      { label: "Calendar", to: AppRoute.Calendar },
      { label: "Term dates", to: `${AppRoute.Calendar}#terms` },
      { label: "Public holidays", to: `${AppRoute.Calendar}#holidays` },
      { label: "Announcements", to: AppRoute.Announcements },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    to: AppRoute.Resources,
    paths: [AppRoute.Resources],
    links: [
      { label: "Uniforms", to: `${AppRoute.Resources}#uniforms` },
      ...(hasBookLists ? [{ label: "Book lists", to: `${AppRoute.Resources}#books` }] : []),
      { label: "Lunch menu", to: `${AppRoute.Resources}#lunch` },
      { label: "Fees and payment", to: `${AppRoute.Resources}#fees` },
      { label: "Forms", to: `${AppRoute.Resources}#forms` },
      ...(hasHandbooks ? [{ label: "Handbooks", to: `${AppRoute.Resources}#${DocumentType.Handbook}` }] : []),
    ],
  },
];
};

export const CONTACT_LINK: NavLinkItem = { label: "Contact", to: AppRoute.Contact };
export const ACHIEVEMENTS_LINK: NavLinkItem = { label: "Achievements", to: AppRoute.Achievements };
export const ADMISSIONS_LINK: NavLinkItem = { label: "Admissions", to: AppRoute.Admissions };

export const NOT_FOUND_LINKS: NavLinkItem[] = [
  { label: "Home", to: AppRoute.Home },
  ADMISSIONS_LINK,
  { label: "Calendar", to: AppRoute.Calendar },
  CONTACT_LINK,
];
