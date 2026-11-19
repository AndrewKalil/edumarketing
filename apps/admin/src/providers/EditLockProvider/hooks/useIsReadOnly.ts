import { DraftStatus } from "@edumarketing/domain";

import { useDraftStatus } from "../../DraftProvider";
import { LockState } from "../EditLockProvider.constants";
import { useEditLock } from "./useEditLock";

// True when no one has started editing (Free), someone else is editing, or my draft is waiting for approval / clashing.
// Field wrappers read this, so screens never write read-only code themselves.
// Editable only when lockState === Mine (I explicitly clicked "Start editing" to acquire the lock).
export const useIsReadOnly = (): boolean => {
  const { lockState } = useEditLock();
  const { draftStatus } = useDraftStatus();
  return (
    lockState === LockState.Free ||
    lockState === LockState.Other ||
    draftStatus === DraftStatus.Submitted ||
    draftStatus === DraftStatus.Conflicted
  );
};
