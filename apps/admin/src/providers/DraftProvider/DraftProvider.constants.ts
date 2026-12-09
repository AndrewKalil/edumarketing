import { createContext } from "react";

import type { DraftContextValue } from "./DraftProvider.types";

export enum SaveStatusState {
  Idle = "idle",
  Saving = "saving",
  Saved = "saved",
  Offline = "offline",
  Error = "error",
}

export const SAVED_FADE_MS = 3000;
export const DRAFT_REFETCH_INTERVAL_MS = 30000;

export const DRAFT_COPY = {
  accessLost: "You no longer have access to this section.",
  editSkipped: "One edit could not be saved and was skipped. The rest of your edits are saving.",
};

export const DraftContext = createContext<DraftContextValue | null>(null);
