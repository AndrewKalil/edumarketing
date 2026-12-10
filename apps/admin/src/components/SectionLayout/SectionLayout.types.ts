import type { SectionKey } from "@edumarketing/domain";
import type { LucideIcon } from "lucide-react";

export interface SectionItem {
  // The route segment of the section, relative to the page's root.
  section: string;
  label: string;
  icon: LucideIcon;
  // The permission that opens the section. Left out when the whole page is already gated, as Settings is.
  sectionKey?: SectionKey;
}

// The menu and the phone sheet draw the same list.
export interface SectionListProps {
  items: SectionItem[];
  activeSection: string | null;
  menuLabel: string;
  // How many items in a section still need the school's input, by section. Zero or missing shows nothing.
  badgeCounts?: Record<string, number>;
}

export interface SectionLayoutProps {
  items: SectionItem[];
  menuLabel: string;
  badgeCounts?: Record<string, number>;
  // The route segment the sections sit under, for example "academics".
  rootSegment: string;
}

export interface UseSectionItemsOptions {
  items: SectionItem[];
  rootSegment: string;
}

export interface GetActiveSectionOptions {
  pathname: string;
  items: SectionItem[];
  rootSegment: string;
}
