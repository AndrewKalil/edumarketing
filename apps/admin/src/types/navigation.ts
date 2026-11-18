import type { LucideIcon } from "lucide-react";

import type { NavigationGroup , AppRoute, SchoolRoutePath } from "~constants";

export interface NavigationItem {
  // Relative to the school for school screens; absolute for platform screens.
  path: SchoolRoutePath | AppRoute;
  label: string;
  group: NavigationGroup;
  icon: LucideIcon;
  isPlatformOnly?: boolean;
}

export interface NavigationGroupView {
  group: NavigationGroup;
  label: string;
  items: NavigationItem[];
}

// Count per item path, shown as a pill on the right of the item.
export type NavigationBadges = Partial<Record<string, number>>;
