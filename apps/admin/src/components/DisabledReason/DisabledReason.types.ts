import type { ReactNode } from "react";

export interface DisabledReasonProps {
  // Shown beside the control while it is disabled; empty when the action is available.
  reason?: string;
  // The (disabled) control, usually a Button.
  children: ReactNode;
}
