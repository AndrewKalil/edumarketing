import type { ReactNode } from "react";

import type { LockLostReason } from "~services";

import type { LockState } from "./EditLockProvider.constants";

export interface EditLockContextValue {
  lockState: LockState;
  // Name of the person holding an active lock; null when Free.
  holderName: string | null;
  expiresAt: string | null;
  // Whole minutes until the lock expires, rounded up; null when Free.
  minutesLeft: number | null;
  // Why I lost the lock (set on my draft while someone else holds it, or after they did).
  lostReason: LockLostReason | null;
  isLostModalOpen: boolean;
  isPending: boolean;
  onDoneEditingHandler: () => Promise<void>;
  onTakeOverHandler: () => Promise<boolean>;
  onContinueEditingHandler: () => Promise<boolean>;
  onDismissLostHandler: () => void;
}

export interface EditLockProviderProps {
  children: ReactNode;
}

export interface UseEditLockActionsOptions {
  schoolId: string | null;
  // Called after the lock was re-acquired, so the lost-lock modal can close right away.
  onContinued: () => void;
}

export interface UseLockCountdownOptions {
  // The countdown only runs for my own lock.
  isMine: boolean;
  expiresAtMs: number | null;
  onExpired: () => void;
}

export interface GetMinutesLeftOptions {
  expiresAtMs: number | null;
  nowMs: number;
}
