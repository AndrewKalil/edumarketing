import type { SectionKey } from "@edumarketing/domain";
import type { LucideIcon } from "lucide-react";

import type { SchoolRoutePath } from "~constants";

export interface SectionLink {
  key: SectionKey;
  label: string;
  path: SchoolRoutePath;
  icon: LucideIcon;
}

export interface SectionsProps {
  sections: SectionKey[];
}
