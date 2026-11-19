import { useEffect, useRef, useState } from "react";

import { LOCK_COUNTDOWN_MINUTES, LOCK_TICK_MS, MS_PER_MINUTE } from "../EditLockProvider.constants";
import type { UseLockCountdownOptions } from "../EditLockProvider.types";

// The current time, refreshed every second but only during the last LOCK_COUNTDOWN_MINUTES of my own
// lock. Outside that window no timer runs (a single timeout waits for the window to start).
export const useLockCountdown = (options: UseLockCountdownOptions): number => {
  const { isMine, expiresAtMs, onExpired } = options;
  const [nowMs, setNowMs] = useState(() => Date.now());
  const onExpiredRef = useRef(onExpired);

  useEffect(() => {
    onExpiredRef.current = onExpired;
  }, [onExpired]);

  useEffect(() => {
    if (!isMine || expiresAtMs === null) return undefined;

    let interval: ReturnType<typeof setInterval> | undefined;
    let hasExpired = false;

    const tick = () => {
      const current = Date.now();
      setNowMs(current);
      if (current >= expiresAtMs && !hasExpired) {
        hasExpired = true;
        onExpiredRef.current();
      }
    };
    const startTicking = () => {
      tick();
      interval = setInterval(tick, LOCK_TICK_MS);
    };

    const delay = expiresAtMs - LOCK_COUNTDOWN_MINUTES * MS_PER_MINUTE - Date.now();
    const timeout = delay > 0 ? setTimeout(startTicking, delay) : undefined;
    if (delay <= 0) startTicking();

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [isMine, expiresAtMs]);

  return nowMs;
};
