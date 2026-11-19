import { LockState } from "~providers";

import { useLockIndicator } from "./LockIndicator.hooks";
import { LockIndicatorFree } from "./LockIndicatorFree";
import { LockIndicatorMine } from "./LockIndicatorMine";
import { LockIndicatorOther } from "./LockIndicatorOther";

// Persistent topbar widget showing who holds the editing lock.
// Free → pencil (click to start). Mine → check (click to end, countdown if expiring).
// Other → amber lock with tooltip and optional Take over (admins only).
export const LockIndicator = () => {
  const {
    lockState,
    holderName,
    minutesLeft,
    isCountdown,
    isPending,
    canTakeOver,
    tooltipOther,
    isTakeOverOpen,
    onStartEditingHandler,
    onDoneEditingHandler,
    onTakeOverOpenHandler,
    onTakeOverCloseHandler,
    onTakeOverConfirmHandler,
  } = useLockIndicator();

  if (lockState === LockState.Free) {
    return <LockIndicatorFree isPending={isPending} onStart={onStartEditingHandler} />;
  }

  return lockState === LockState.Mine ? (
    <LockIndicatorMine
      minutesLeft={minutesLeft}
      isCountdown={isCountdown}
      isPending={isPending}
      onDone={onDoneEditingHandler}
    />
  ) : (
    <LockIndicatorOther
      holderName={holderName}
      tooltip={tooltipOther}
      canTakeOver={canTakeOver}
      isPending={isPending}
      isTakeOverOpen={isTakeOverOpen}
      onOpen={onTakeOverOpenHandler}
      onClose={onTakeOverCloseHandler}
      onConfirm={onTakeOverConfirmHandler}
    />
  );
};
