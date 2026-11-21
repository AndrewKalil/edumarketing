import { Modal } from "antd";

import { DocumentUploadPanel } from "../DocumentUploadPanel";
import { DOCUMENT_UPLOAD_DIALOG_COPY, DOCUMENT_UPLOAD_DIALOG_WIDTH } from "./DocumentUploadDialog.constants";
import type { DocumentUploadDialogProps } from "./DocumentUploadDialog.types";

// The topbar plus opens this: drop up to 5 PDFs and the setup modal opens at once for their details.
export const DocumentUploadDialog = (props: DocumentUploadDialogProps) => {
  const { isOpen, defaultYearId, presetType, onClose, onDropped } = props;

  return (
    <Modal
      open={isOpen}
      title={DOCUMENT_UPLOAD_DIALOG_COPY.title}
      width={DOCUMENT_UPLOAD_DIALOG_WIDTH}
      footer={null}
      destroyOnHidden
      onCancel={onClose}
    >
      <DocumentUploadPanel defaultYearId={defaultYearId} presetType={presetType} onDropped={onDropped} />
    </Modal>
  );
};
