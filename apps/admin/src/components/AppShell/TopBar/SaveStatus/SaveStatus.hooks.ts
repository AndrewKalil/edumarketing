import { useEffect, useState } from "react";

import { SAVED_FADE_MS, SaveStatusState, useDraftStatus } from "~providers";

import { ALL_SAVED_COPY, SAVE_STATUS_COPY } from "./SaveStatus.constants";

// "Saved" settles into a muted "All changes saved" after SAVED_FADE_MS.
export const useSaveStatus = () => {
  const { status, onRetryHandler } = useDraftStatus();
  const [hasFaded, setHasFaded] = useState(false);

  useEffect(() => {
    if (status !== SaveStatusState.Saved) {
      setHasFaded(false);
      return undefined;
    }
    const timer = setTimeout(() => setHasFaded(true), SAVED_FADE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const isSettled = status === SaveStatusState.Saved && hasFaded;
  const label = isSettled ? ALL_SAVED_COPY : SAVE_STATUS_COPY[status];

  return {
    label,
    isMuted: isSettled,
    isError: status === SaveStatusState.Error,
    onRetryHandler,
  };
};
