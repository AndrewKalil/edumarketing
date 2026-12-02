import type { NavGroup } from "~constants";

export interface DropdownPanelProps {
  group: NavGroup;
  isActive: boolean;
  // The last group hangs from the right edge.
  isAlignedRight: boolean;
}
