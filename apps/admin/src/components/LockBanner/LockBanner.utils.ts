import { EDIT_LOCK_TTL_MINUTES } from "@edumarketing/domain";

import { LOCK_COUNTDOWN_MINUTES } from "~providers";

import { LOCK_BANNER_COPY } from "./LockBanner.constants";
import type { GetOtherLockTitleOptions } from "./LockBanner.types";

export const formatMinutes = (minutes: number): string => {
  if (minutes <= 0) return LOCK_BANNER_COPY.lessThanMinute;
  return minutes === 1 ? "1 minute" : `${minutes} minutes`;
};

export const getOtherLockTitle = (options: GetOtherLockTitleOptions): string => {
  const { holderName, minutesLeft } = options;
  const name = holderName ?? LOCK_BANNER_COPY.someone;
  const left = minutesLeft === null ? "" : ` (about ${formatMinutes(minutesLeft)} left)`;
  return `${name} is editing. Editing unlocks when the session ends or after ${EDIT_LOCK_TTL_MINUTES} minutes without changes${left}.`;
};

// True in the last LOCK_COUNTDOWN_MINUTES of my own lock.
export const isCountdownActive = (minutesLeft: number | null): boolean =>
  minutesLeft !== null && minutesLeft <= LOCK_COUNTDOWN_MINUTES;

export const getMineLockTitle = (minutesLeft: number | null): string =>
  minutesLeft !== null && isCountdownActive(minutesLeft)
    ? `Your editing session ends in ${formatMinutes(minutesLeft)} without changes.`
    : LOCK_BANNER_COPY.mine;
