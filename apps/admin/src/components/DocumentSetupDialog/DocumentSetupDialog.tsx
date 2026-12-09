import { Button, Modal } from "antd";

import { DIALOG_DONE_FOOTER_COPY } from "../DialogDoneFooter";
import { DocumentActionButtons } from "./DocumentActionButtons";
import { DOCUMENT_SETUP_DIALOG_COPY, DOCUMENT_SETUP_DIALOG_WIDTH } from "./DocumentSetupDialog.constants";
import { useDocumentSetupDialog } from "./DocumentSetupDialog.hooks";
import { DocumentSetupForm } from "./DocumentSetupForm";
import { DocumentUsageList } from "./DocumentUsageList";
import type { DocumentSetupDialogProps } from "./DocumentSetupDialog.types";

// One modal for both jobs: the setup tasks after an upload (?setup=) and editing one document (?edit=).
export const DocumentSetupDialog = (props: DocumentSetupDialogProps) => {
  const { uploads, onRetryUpload } = props;
  const {
    isOpen,
    isSetup,
    entry,
    stepLabel,
    hasBack,
    isLast,
    onNextHandler,
    onBackHandler,
    onCloseHandler,
    onRemoveUploadHandler,
    onDuplicatedHandler,
  } = useDocumentSetupDialog();

  return (
    <Modal
      open={isOpen}
      title={isSetup ? DOCUMENT_SETUP_DIALOG_COPY.setupTitle : DOCUMENT_SETUP_DIALOG_COPY.editTitle}
      width={DOCUMENT_SETUP_DIALOG_WIDTH}
      destroyOnHidden
      onCancel={onCloseHandler}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!isSetup && (
            <span className="w-full text-left text-sm text-[color:var(--color-muted)]">
              {DIALOG_DONE_FOOTER_COPY.note}
            </span>
          )}
          {isSetup && (
            <Button type="text" danger onClick={onRemoveUploadHandler}>
              {DOCUMENT_SETUP_DIALOG_COPY.removeUpload}
            </Button>
          )}
          {!isSetup && entry !== null && (
            <DocumentActionButtons entry={entry} onDuplicated={onDuplicatedHandler} onDeleted={onCloseHandler} />
          )}
          <div className="flex items-center gap-2">
            {isSetup && hasBack && <Button onClick={onBackHandler}>{DOCUMENT_SETUP_DIALOG_COPY.back}</Button>}
            {isSetup && (
              <Button type="primary" onClick={onNextHandler}>
                {isLast ? DOCUMENT_SETUP_DIALOG_COPY.done : DOCUMENT_SETUP_DIALOG_COPY.next}
              </Button>
            )}
            {!isSetup && (
              <Button type="primary" onClick={onCloseHandler}>
                {DOCUMENT_SETUP_DIALOG_COPY.done}
              </Button>
            )}
          </div>
        </div>
      }
    >
      {entry !== null && (
        <div className="mt-4 flex flex-col gap-5">
          {isSetup && <p className="m-0 text-sm text-[color:var(--color-muted)]">{stepLabel}</p>}
          <DocumentSetupForm
            key={entry.document.id}
            document={entry.document}
            upload={uploads[entry.document.id] ?? null}
            onRetryUpload={onRetryUpload}
          />
          {!isSetup && <DocumentUsageList documentId={entry.document.id} type={entry.document.type} />}
        </div>
      )}
    </Modal>
  );
};
