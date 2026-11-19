import { Button } from "antd";

import { TakeOverModal } from "~components/TakeOverModal";

import { LockBanner } from "../LockBanner";
import { LOCK_BANNER_COPY, LOCK_BANNER_TYPE } from "../LockBanner.constants";
import { useOtherLockBanner } from "./OtherLockBanner.hooks";

// Shown to everyone else while someone is editing. Only admins get the Take over action.
export const OtherLockBanner = () => {
  const { title, holderName, canTakeOver, isOpen, isPending, onOpenHandler, onCloseHandler, onConfirmHandler } =
    useOtherLockBanner();

  return (
    <>
      <LockBanner
        type={LOCK_BANNER_TYPE.info}
        title={title}
        action={
          canTakeOver ? (
            <Button size="small" onClick={onOpenHandler}>
              {LOCK_BANNER_COPY.takeOver}
            </Button>
          ) : undefined
        }
      />
      <TakeOverModal
        isOpen={isOpen}
        holderName={holderName}
        isPending={isPending}
        onConfirm={onConfirmHandler}
        onCancel={onCloseHandler}
      />
    </>
  );
};
