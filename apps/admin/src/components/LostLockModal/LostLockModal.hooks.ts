import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { LockState, useEditLock } from "~providers";

export const useLostLockModal = () => {
  const navigate = useNavigate();
  const {
    isLostModalOpen,
    lostReason,
    lockState,
    isPending,
    onContinueEditingHandler,
    onDismissLostHandler,
  } = useEditLock();

  const onContinueHandler = useCallback(async () => {
    await onContinueEditingHandler();
  }, [onContinueEditingHandler]);

  const onReviewHandler = useCallback(() => {
    onDismissLostHandler();
    navigate(SchoolRoutePath.Review);
  }, [onDismissLostHandler, navigate]);

  return {
    isOpen: isLostModalOpen,
    reason: lostReason,
    // While someone else holds the lock there is nothing to continue into.
    canContinue: lockState !== LockState.Other,
    isPending,
    onContinueHandler,
    onReviewHandler,
    onDismissHandler: onDismissLostHandler,
  };
};
