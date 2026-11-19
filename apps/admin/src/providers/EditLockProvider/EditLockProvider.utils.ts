import type { LockStatus } from "~services";

import { LockState, MS_PER_MINUTE } from "./EditLockProvider.constants";
import type { GetMinutesLeftOptions } from "./EditLockProvider.types";

// No status (not a member), an expired lock or no holder all mean nobody is editing.
export const getLockState = (status: LockStatus | null): LockState => {
  if (!status || !status.isActive || !status.heldBy) return LockState.Free;
  return status.isMine ? LockState.Mine : LockState.Other;
};

export const getMinutesLeft = (options: GetMinutesLeftOptions): number | null => {
  const { expiresAtMs, nowMs } = options;
  if (expiresAtMs === null) return null;
  return Math.max(0, Math.ceil((expiresAtMs - nowMs) / MS_PER_MINUTE));
};

export const toTimestamp = (value: string | null): number | null => {
  if (value === null) return null;
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? null : timestamp;
};
