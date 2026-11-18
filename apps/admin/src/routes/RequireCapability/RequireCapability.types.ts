import type { ReactNode } from "react";
import type { Capability } from "@edumarketing/domain";

export interface RequireCapabilityProps {
  capability: Capability;
  children: ReactNode;
}
