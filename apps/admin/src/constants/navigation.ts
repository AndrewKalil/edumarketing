import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  Clock,
  FileText,
  History,
  Inbox,
  Info,
  LayoutDashboard,
  Megaphone,
  School,
  Settings,
  Shirt,
  Trophy,
  Type,
  UserCog,
  Users,
  Utensils,
} from "lucide-react";

import type { NavigationItem } from "~types";

import { AppRoute, SchoolRoutePath } from "./routes";

export enum NavigationGroup {
  Overview = "overview",
  News = "news",
  Families = "families",
  School = "school",
  Manage = "manage",
  Platform = "platform",
}

export const NAVIGATION_GROUP_LABELS: Record<NavigationGroup, string> = {
  [NavigationGroup.Overview]: "Overview",
  [NavigationGroup.News]: "News & dates",
  [NavigationGroup.Families]: "Families",
  [NavigationGroup.School]: "School",
  [NavigationGroup.Manage]: "Manage",
  [NavigationGroup.Platform]: "Platform",
};

export const NAVIGATION_ICON_SIZE = 20;
export const NAVIGATION_ICON_STROKE_WIDTH = 1.75;

// Stub of the permission-aware nav (design system §7.1). Replaced by domain getNavigation in the role-nav ticket.
export const NAVIGATION_ITEMS: NavigationItem[] = [
  { path: SchoolRoutePath.Dashboard, label: "Dashboard", group: NavigationGroup.Overview, icon: LayoutDashboard },
  { path: SchoolRoutePath.Announcements, label: "Announcements", group: NavigationGroup.News, icon: Megaphone },
  { path: SchoolRoutePath.Events, label: "Events", group: NavigationGroup.News, icon: CalendarDays },
  { path: SchoolRoutePath.TermDates, label: "Term dates", group: NavigationGroup.News, icon: Clock },
  { path: SchoolRoutePath.Lunch, label: "Lunch menus", group: NavigationGroup.Families, icon: Utensils },
  { path: SchoolRoutePath.Documents, label: "Documents", group: NavigationGroup.Families, icon: FileText },
  { path: SchoolRoutePath.Uniforms, label: "Uniforms", group: NavigationGroup.Families, icon: Shirt },
  { path: SchoolRoutePath.People, label: "People", group: NavigationGroup.School, icon: Users },
  { path: SchoolRoutePath.Athletics, label: "Athletics", group: NavigationGroup.School, icon: Trophy },
  { path: SchoolRoutePath.Admissions, label: "Admissions", group: NavigationGroup.School, icon: ClipboardList },
  { path: SchoolRoutePath.Academics, label: "Academics", group: NavigationGroup.School, icon: BookOpen },
  { path: SchoolRoutePath.About, label: "About", group: NavigationGroup.School, icon: Info },
  { path: SchoolRoutePath.PageText, label: "Page text", group: NavigationGroup.School, icon: Type },
  { path: SchoolRoutePath.Messages, label: "Messages", group: NavigationGroup.Manage, icon: Inbox },
  { path: SchoolRoutePath.Users, label: "Users", group: NavigationGroup.Manage, icon: UserCog },
  { path: SchoolRoutePath.Settings, label: "Settings", group: NavigationGroup.Manage, icon: Settings },
  { path: SchoolRoutePath.Activity, label: "Activity", group: NavigationGroup.Manage, icon: History },
  {
    path: AppRoute.PlatformSchools,
    label: "Schools",
    group: NavigationGroup.Platform,
    icon: School,
    isPlatformOnly: true,
  },
];
