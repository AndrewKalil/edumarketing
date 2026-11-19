import { Button, Modal } from "antd";

import { LOST_LOCK_COPY, LOST_LOCK_TITLES } from "./LostLockModal.constants";
import { useLostLockModal } from "./LostLockModal.hooks";

// Explains why editing stopped and reassures: the draft is kept. Mounted once in the shell.
export const LostLockModal = () => {
  const { isOpen, reason, canContinue, isPending, onContinueHandler, onReviewHandler, onDismissHandler } =
    useLostLockModal();

  return (
    <Modal
      open={isOpen}
      title={reason ? LOST_LOCK_TITLES[reason] : null}
      onCancel={onDismissHandler}
      destroyOnHidden
      footer={
        <>
          <Button onClick={onReviewHandler}>{LOST_LOCK_COPY.review}</Button>
          {canContinue ? (
            <Button type="primary" loading={isPending} onClick={onContinueHandler}>
              {LOST_LOCK_COPY.continue}
            </Button>
          ) : null}
        </>
      }
    >
      <p>{LOST_LOCK_COPY.kept}</p>
    </Modal>
  );
};
