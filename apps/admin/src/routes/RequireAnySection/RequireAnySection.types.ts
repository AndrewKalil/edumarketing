import type { ReactNode } from "react";
import type { SectionKey } from "@edumarketing/domain";

export interface RequireAnySectionProps {
  sections: SectionKey[];
  children: ReactNode;
}
