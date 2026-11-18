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

export const DraftContext = createContext<DraftContextValue | null>(null);
