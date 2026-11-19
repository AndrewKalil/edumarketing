import { useEditLock } from "~providers";

import { getMineLockTitle, isCountdownActive } from "../LockBanner.utils";

export const useMineLockBanner = () => {
  const { minutesLeft, isPending, onDoneEditingHandler } = useEditLock();

  return {
    title: getMineLockTitle(minutesLeft),
    isCountdown: isCountdownActive(minutesLeft),
    isPending,
    onDoneEditingHandler,
  };
};
