import type { NavigationItem } from "~types";

export interface SidebarNavItemProps {
  item: NavigationItem;
  // Decided by the menu, so only the most specific item is highlighted.
  isActive: boolean;
  badge?: number;
  // Called after the item is chosen; the mobile drawer uses it to close itself.
  onNavigate?: () => void;
}
