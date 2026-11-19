import { Button } from "antd";

import { LOCK_BANNER_TYPE, LockBanner } from "~components/LockBanner";

import { AWAITING_APPROVAL_COPY } from "./AwaitingApprovalBanner.constants";
import { useAwaitingApprovalBanner } from "./AwaitingApprovalBanner.hooks";

// Shown while my draft waits for an admin: editing is read-only, and Recall brings it back.
export const AwaitingApprovalBanner = () => {
  const { isPending, onRecallClickHandler } = useAwaitingApprovalBanner();

  return (
    <LockBanner
      type={LOCK_BANNER_TYPE.info}
      title={AWAITING_APPROVAL_COPY.title}
      action={
        <Button size="small" loading={isPending} onClick={onRecallClickHandler}>
          {AWAITING_APPROVAL_COPY.recall}
        </Button>
      }
    />
  );
};
