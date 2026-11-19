import { Button } from "antd";

import { LockBanner } from "../LockBanner";
import { LOCK_BANNER_COPY, LOCK_BANNER_TYPE } from "../LockBanner.constants";
import { useMineLockBanner } from "./MineLockBanner.hooks";

// Shown to the person holding the lock: how to hand it back, and a countdown in the last minutes.
export const MineLockBanner = () => {
  const { title, isCountdown, isPending, onDoneEditingHandler } = useMineLockBanner();

  return (
    <LockBanner
      type={isCountdown ? LOCK_BANNER_TYPE.warning : LOCK_BANNER_TYPE.info}
      title={title}
      action={
        <Button size="small" loading={isPending} onClick={onDoneEditingHandler}>
          {LOCK_BANNER_COPY.doneEditing}
        </Button>
      }
    />
  );
};
