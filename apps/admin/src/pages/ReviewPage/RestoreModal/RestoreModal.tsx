import { Modal } from "antd";

import { RESTORE_MODAL_COPY } from "./RestoreModal.constants";
import type { RestoreModalProps } from "./RestoreModal.types";

// Warns before discarding everything after a point in the draft; lists exactly what will be lost.
export const RestoreModal = (props: RestoreModalProps) => {
  const { isOpen, lines, hiddenCount, totalCount, isPending, onConfirm, onCancel } = props;

  return (
    <Modal
      open={isOpen}
      title={RESTORE_MODAL_COPY.title}
      okText={RESTORE_MODAL_COPY.confirm}
      cancelText={RESTORE_MODAL_COPY.cancel}
      okButtonProps={{ danger: true }}
      confirmLoading={isPending}
      cancelButtonProps={{ autoFocus: true }}
      onOk={onConfirm}
      onCancel={onCancel}
      destroyOnHidden
    >
      <p>{`These ${totalCount} ${totalCount === 1 ? "change" : "changes"} will be discarded:`}</p>
      <ul className="pl-5">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {hiddenCount > 0 ? <p>{`and ${hiddenCount} more`}</p> : null}
      <p>{RESTORE_MODAL_COPY.note}</p>
    </Modal>
  );
};
