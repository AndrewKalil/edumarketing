import { DraftStatus } from "@edumarketing/domain";

import { useDraftStatus } from "../../DraftProvider";
import { LockState } from "../EditLockProvider.constants";
import { useEditLock } from "./useEditLock";

// True when someone else is editing, or my draft is waiting for approval or clashes with a publish.
// Field wrappers read this, so screens never write read-only code themselves.
export const useIsReadOnly = (): boolean => {
  const { lockState } = useEditLock();
  const { draftStatus } = useDraftStatus();
  return (
    lockState === LockState.Other ||
    draftStatus === DraftStatus.Submitted ||
    draftStatus === DraftStatus.Conflicted
  );
};
