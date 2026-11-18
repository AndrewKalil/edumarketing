import type { ReactNode } from "react";
import type { Capability, SectionKey } from "@edumarketing/domain";

export interface RequireScreenProps {
  section?: SectionKey;
  capability?: Capability;
  children: ReactNode;
}
