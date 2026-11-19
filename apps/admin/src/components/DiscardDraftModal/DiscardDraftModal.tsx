import { Modal } from "antd";

import { DISCARD_MODAL_COPY } from "./DiscardDraftModal.constants";
import type { DiscardDraftModalProps } from "./DiscardDraftModal.types";

// Confirms throwing a draft away (an admin discarding a submission, or an author starting from scratch).
export const DiscardDraftModal = (props: DiscardDraftModalProps) => {
  const { isOpen, title, body, confirmLabel, isPending, onConfirm, onCancel } = props;

  return (
    <Modal
      open={isOpen}
      title={title}
      okText={confirmLabel}
      cancelText={DISCARD_MODAL_COPY.cancel}
      okButtonProps={{ danger: true }}
      cancelButtonProps={{ autoFocus: true }}
      confirmLoading={isPending}
      onOk={onConfirm}
      onCancel={onCancel}
      destroyOnHidden
    >
      <p>{body}</p>
    </Modal>
  );
};
