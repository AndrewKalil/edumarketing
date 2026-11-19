import { createContext } from "react";

import type { EditLockContextValue } from "./EditLockProvider.types";

// Who holds the editing lock, from my point of view. An expired lock counts as Free.
export enum LockState {
  Free = "free",
  Mine = "mine",
  Other = "other",
}

export const LOCK_COUNTDOWN_MINUTES = 3;
export const MS_PER_MINUTE = 60000;
export const LOCK_TICK_MS = 1000;

export const EDIT_LOCK_COPY = {
  someone: "Someone",
  editingNow: "is editing now.",
  releaseFailed: "Couldn't end the editing session. Try again.",
  takeOverFailed: "Couldn't take over editing. Try again.",
  continueFailed: "Couldn't resume editing. Try again.",
  tookOver: "You're now editing. The changes made so far are kept as a draft.",
} as const;

export const READ_ONLY_REASONS = {
  isEditing: "is editing.",
  submitted: "Waiting for approval.",
  conflicted: "Resolve the clash first.",
} as const;

export const EditLockContext = createContext<EditLockContextValue | null>(null);
