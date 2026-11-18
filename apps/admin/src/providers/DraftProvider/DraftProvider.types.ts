import type { ReactNode } from "react";

import type { SaveStatusState } from "./DraftProvider.constants";

export interface DraftContextValue {
  status: SaveStatusState;
  // Pending changes in my draft; drives "Review changes (N)".
  pendingCount: number;
  onRetryHandler: () => void;
}

export interface DraftProviderProps {
  children: ReactNode;
}
