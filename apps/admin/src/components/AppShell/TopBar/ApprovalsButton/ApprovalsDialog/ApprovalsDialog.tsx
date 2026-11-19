import { Modal } from "antd";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

import { ApprovalRow } from "./ApprovalRow";
import { APPROVALS_DIALOG_COPY } from "./ApprovalsDialog.constants";
import styles from "./ApprovalsDialog.module.scss";
import type { ApprovalsDialogProps } from "./ApprovalsDialog.types";

// A quick inbox only: reviewing and publishing happen on the full review screen.
export const ApprovalsDialog = (props: ApprovalsDialogProps) => {
  const { isOpen, drafts, onClose } = props;

  return (
    <Modal
      open={isOpen}
      title={APPROVALS_DIALOG_COPY.title}
      footer={null}
      onCancel={onClose}
      destroyOnHidden
    >
      <p className={styles.hint}>{APPROVALS_DIALOG_COPY.hint}</p>
      <ul className={styles.list}>
        {drafts.map((draft) => (
          <ApprovalRow key={draft.id} draft={draft} onReview={onClose} />
        ))}
      </ul>
      <Link to={SchoolRoutePath.Approvals} onClick={onClose}>
        {APPROVALS_DIALOG_COPY.seeAll}
      </Link>
    </Modal>
  );
};
