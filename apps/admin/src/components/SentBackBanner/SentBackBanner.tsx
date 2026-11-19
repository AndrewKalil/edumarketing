import { Button } from "antd";

import { LOCK_BANNER_TYPE, LockBanner } from "~components/LockBanner";

import { SENT_BACK_COPY } from "./SentBackBanner.constants";
import { useSentBackBanner } from "./SentBackBanner.hooks";

// The admin sent the draft back with a note. Dismiss removes the note; resubmitting also clears it.
export const SentBackBanner = () => {
  const { reviewNote, isPending, onDismissClickHandler } = useSentBackBanner();

  return (
    <LockBanner
      type={LOCK_BANNER_TYPE.warning}
      title={`${SENT_BACK_COPY.prefix} ${reviewNote}`}
      action={
        <Button size="small" loading={isPending} onClick={onDismissClickHandler}>
          {SENT_BACK_COPY.dismiss}
        </Button>
      }
    />
  );
};
