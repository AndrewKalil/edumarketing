import { Modal } from "antd";

import { REMOVE_CONSENT_COPY } from "../ConsentCard/ConsentCard.constants";
import type { RemoveConsentConfirmProps } from "./RemoveConsentConfirm.types";

// Shown over the person's modal when consent is unticked on a live student.
export const RemoveConsentConfirm = (props: RemoveConsentConfirmProps) => {
  const { isOpen, onConfirm, onCancel } = props;

  return (
    <Modal
      open={isOpen}
      title={REMOVE_CONSENT_COPY.title}
      okText={REMOVE_CONSENT_COPY.confirm}
      cancelText={REMOVE_CONSENT_COPY.cancel}
      okButtonProps={{ danger: true }}
      destroyOnHidden
      onOk={onConfirm}
      onCancel={onCancel}
    >
      <p className="m-0">{REMOVE_CONSENT_COPY.body}</p>
    </Modal>
  );
};
