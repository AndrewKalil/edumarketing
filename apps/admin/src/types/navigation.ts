import type {
  NavigationGroup,
  NavigationItem as DomainNavigationItem,
} from "@edumarketing/domain";
import type { LucideIcon } from "lucide-react";

import type { AppRoute, SchoolRoutePath } from "~constants";

export interface NavigationItemMeta {
  // Relative to the school for school screens; absolute for platform screens.
  path: SchoolRoutePath | AppRoute;
  icon: LucideIcon;
}

export interface NavigationItem extends DomainNavigationItem, NavigationItemMeta {}

export interface NavigationGroupView {
  group: NavigationGroup;
  label: string;
  items: NavigationItem[];
}

// Count per item path, shown as a pill on the right of the item.
export type NavigationBadges = Partial<Record<string, number>>;
