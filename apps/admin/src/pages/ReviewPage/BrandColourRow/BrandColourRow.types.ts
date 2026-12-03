import type { DraftChange } from "@edumarketing/domain";

import type { ChangeRowShared } from "../ChangeRow";

export interface BrandColourRowProps {
  // The pending colour changes of the school, newest first.
  changes: DraftChange[];
  shared: ChangeRowShared;
}

export interface ColourDifference {
  field: string;
  label: string;
  from: string | null;
  to: string | null;
}
