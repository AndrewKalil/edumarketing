import type { NavigationItem } from "~types";

export interface SidebarNavItemProps {
  item: NavigationItem;
  badge?: number;
  // Called after the item is chosen; the mobile drawer uses it to close itself.
  onNavigate?: () => void;
}
