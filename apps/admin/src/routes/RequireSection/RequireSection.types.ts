import type { ReactNode } from "react";
import type { SectionKey } from "@edumarketing/domain";

export interface RequireSectionProps {
  section: SectionKey;
  children: ReactNode;
}
