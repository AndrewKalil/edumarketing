import { DraftStatus } from "@edumarketing/domain";

import { useDraftStatus } from "../../DraftProvider";
import { EDIT_LOCK_COPY, LockState, READ_ONLY_REASONS } from "../EditLockProvider.constants";
import { useEditLock } from "./useEditLock";

// The text for DisabledReason beside a disabled action; null when editing is allowed.
export const useReadOnlyReason = (): string | null => {
  const { lockState, holderName } = useEditLock();
  const { draftStatus } = useDraftStatus();

  if (draftStatus === DraftStatus.Conflicted) return READ_ONLY_REASONS.conflicted;
  if (draftStatus === DraftStatus.Submitted) return READ_ONLY_REASONS.submitted;
  if (lockState === LockState.Other) return `${holderName ?? EDIT_LOCK_COPY.someone} ${READ_ONLY_REASONS.isEditing}`;
  return null;
};
