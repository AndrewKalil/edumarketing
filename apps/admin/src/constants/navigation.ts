import {
  NAVIGATION_ITEMS as DOMAIN_NAVIGATION_ITEMS,
  NavigationScreen,
  SectionKey,
} from "@edumarketing/domain";
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  Clock,
  FileText,
  History,
  Inbox,
  Images,
  Info,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  School,
  Settings,
  Shirt,
  Trophy,
  UserCog,
  UserRound,
  Users,
  Utensils,
} from "lucide-react";
import type { NavigationKey } from "@edumarketing/domain";

import type { NavigationItem, NavigationItemMeta } from "~types";

import { AppRoute, SchoolRoutePath } from "./routes";

export const NAVIGATION_ICON_SIZE = 20;
export const NAVIGATION_ICON_STROKE_WIDTH = 1.75;

// Where each domain navigation key lives in the admin and which icon it uses.
// Which keys a person sees is decided by getNavigation in @edumarketing/domain.
export const NAVIGATION_ITEM_META: Record<NavigationKey, NavigationItemMeta> = {
  [NavigationScreen.Dashboard]: { path: SchoolRoutePath.Dashboard, icon: LayoutDashboard },
  [SectionKey.Announcements]: { path: SchoolRoutePath.Announcements, icon: Megaphone },
  [SectionKey.Events]: { path: SchoolRoutePath.Events, icon: CalendarDays },
  [SectionKey.Terms]: { path: SchoolRoutePath.TermDates, icon: Clock },
  [SectionKey.Lunch]: { path: SchoolRoutePath.Lunch, icon: Utensils },
  [SectionKey.Documents]: { path: SchoolRoutePath.Documents, icon: FileText },
  [SectionKey.Uniforms]: { path: SchoolRoutePath.Uniforms, icon: Shirt },
  [SectionKey.People]: { path: SchoolRoutePath.AcademicsPeople, icon: Users },
  [SectionKey.Athletics]: { path: SchoolRoutePath.Athletics, icon: Trophy },
  [SectionKey.Admissions]: { path: SchoolRoutePath.Admissions, icon: ClipboardList },
  [SectionKey.Academics]: { path: SchoolRoutePath.Academics, icon: BookOpen },
  [SectionKey.About]: { path: SchoolRoutePath.About, icon: Info },
  [SectionKey.Gallery]: { path: SchoolRoutePath.Gallery, icon: Images },
  [NavigationScreen.Messages]: { path: SchoolRoutePath.Messages, icon: Inbox },
  [NavigationScreen.Users]: { path: SchoolRoutePath.Users, icon: UserCog },
  [NavigationScreen.Settings]: { path: SchoolRoutePath.Settings, icon: Settings },
  [NavigationScreen.Activity]: { path: SchoolRoutePath.Activity, icon: History },
  [NavigationScreen.Help]: { path: SchoolRoutePath.Help, icon: LifeBuoy },
  [NavigationScreen.Profile]: { path: SchoolRoutePath.Profile, icon: UserRound },
  [NavigationScreen.PlatformSchools]: { path: AppRoute.PlatformSchools, icon: School },
};

// Every menu entry regardless of role; used for breadcrumbs.
export const NAVIGATION_ITEMS: NavigationItem[] = DOMAIN_NAVIGATION_ITEMS.map((item) => ({
  ...item,
  ...NAVIGATION_ITEM_META[item.key],
}));
