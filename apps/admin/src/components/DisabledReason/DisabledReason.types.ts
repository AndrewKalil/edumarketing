import type { ReactNode } from "react";

export interface DisabledReasonProps {
  // Shown beside the control while it is disabled; empty when the action is available.
  reason?: string;
  // Pin the control and the reason to the right edge of the row, whatever the reason's length.
  isAlignedEnd?: boolean;
  // The (disabled) control, usually a Button.
  children: ReactNode;
}
