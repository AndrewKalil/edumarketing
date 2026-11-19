import { useCallback } from "react";
import { useDisclosure } from "@kalortech/shared-logic";

import { usePermissions } from "~hooks";
import { LockState, useEditLock , LOCK_COUNTDOWN_MINUTES } from "~providers";

import { LOCK_INDICATOR_COPY } from "./LockIndicator.constants";

export const useLockIndicator = () => {
  const { lockState, holderName, minutesLeft, isPending, onContinueEditingHandler, onDoneEditingHandler, onTakeOverHandler } =
    useEditLock();
  const { can } = usePermissions();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const isCountdown = lockState === LockState.Mine && minutesLeft !== null && minutesLeft <= LOCK_COUNTDOWN_MINUTES;

  const tooltipOther = holderName ? LOCK_INDICATOR_COPY.isEditing(holderName) : LOCK_INDICATOR_COPY.someoneEditing;

  const onTakeOverConfirmHandler = useCallback(async () => {
    const isTakenOver = await onTakeOverHandler();
    if (isTakenOver) onCloseHandler();
  }, [onTakeOverHandler, onCloseHandler]);

  return {
    lockState,
    holderName,
    minutesLeft,
    isCountdown,
    isPending,
    canTakeOver: can.takeOverLock(),
    tooltipOther,
    isTakeOverOpen: isOpen,
    onStartEditingHandler: onContinueEditingHandler,
    onDoneEditingHandler,
    onTakeOverOpenHandler: onOpenHandler,
    onTakeOverCloseHandler: onCloseHandler,
    onTakeOverConfirmHandler,
  };
};
