import { EDIT_LOCK_TTL_MINUTES } from "@edumarketing/domain";

import { LockLostReason } from "~services";

export const LOST_LOCK_TITLES: Record<LockLostReason, string> = {
  [LockLostReason.TakenOver]: "An admin took over editing.",
  [LockLostReason.Expired]: `Your editing session ended after ${EDIT_LOCK_TTL_MINUTES} minutes without changes.`,
};

export const LOST_LOCK_COPY = {
  kept: "Your changes are kept as a draft.",
  review: "Review my changes",
  continue: "Continue editing",
} as const;
