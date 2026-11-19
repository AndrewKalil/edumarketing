import { useCallback } from "react";
import { useDisclosure } from "@kalortech/shared-logic";

import { usePermissions } from "~hooks";
import { useEditLock } from "~providers";

import { getOtherLockTitle } from "../LockBanner.utils";

export const useOtherLockBanner = () => {
  const { holderName, minutesLeft, isPending, onTakeOverHandler } = useEditLock();
  const { can } = usePermissions();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const onConfirmHandler = useCallback(async () => {
    const isTakenOver = await onTakeOverHandler();
    if (isTakenOver) onCloseHandler();
  }, [onTakeOverHandler, onCloseHandler]);

  return {
    title: getOtherLockTitle({ holderName, minutesLeft }),
    holderName,
    canTakeOver: can.takeOverLock(),
    isOpen,
    isPending,
    onOpenHandler,
    onCloseHandler,
    onConfirmHandler,
  };
};
