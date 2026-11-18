import type { ReactNode } from "react";
import type { Capability, SectionKey } from "@edumarketing/domain";

export interface CanProps {
  action: Capability;
  // Required when the action is Capability.EditSection.
  section?: SectionKey;
  children: ReactNode;
  fallback?: ReactNode;
}
