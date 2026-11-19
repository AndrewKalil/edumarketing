import { Modal } from "antd";

import { TAKE_OVER_COPY } from "./TakeOverModal.constants";
import type { TakeOverModalProps } from "./TakeOverModal.types";

// Confirms before taking the lock from someone else; names them and says their changes are kept.
export const TakeOverModal = (props: TakeOverModalProps) => {
  const { isOpen, holderName, isPending, onConfirm, onCancel } = props;

  return (
    <Modal
      open={isOpen}
      title={`Take over editing from ${holderName ?? TAKE_OVER_COPY.someone}?`}
      okText={TAKE_OVER_COPY.confirm}
      cancelText={TAKE_OVER_COPY.cancel}
      confirmLoading={isPending}
      onOk={onConfirm}
      onCancel={onCancel}
      destroyOnHidden
    >
      <p>{TAKE_OVER_COPY.body}</p>
    </Modal>
  );
};
