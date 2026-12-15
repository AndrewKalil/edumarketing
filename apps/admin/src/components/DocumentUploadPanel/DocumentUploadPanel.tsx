import { Alert, Spin, Upload } from "antd";
import { FilePlus } from "lucide-react";

import { DOCUMENT_UPLOAD_COPY, DOCUMENT_ACCEPT } from "./DocumentUploadPanel.constants";
import { useDocumentUpload } from "./DocumentUploadPanel.hooks";
import { PhotoOrderDialog } from "./PhotoOrderDialog";
import type { DocumentUploadPanelProps } from "./DocumentUploadPanel.types";

const { Dragger } = Upload;
const ICON_SIZE = 28;

// Drop zone for the upload modal and the empty state of the Documents page. Files that pass the checks leave
// straight away; only problems stay on screen.
export const DocumentUploadPanel = (props: DocumentUploadPanelProps) => {
  const { notice, rejected, isChecking, isCombining, pending, onFilesAddedHandler, onCombineHandler, onKeepSeparateHandler, onCancelOrderHandler } = useDocumentUpload(props);

  const busyTitle = isCombining ? DOCUMENT_UPLOAD_COPY.combining : DOCUMENT_UPLOAD_COPY.checking;
  const title = isChecking || isCombining ? busyTitle : DOCUMENT_UPLOAD_COPY.dropTitle;

  return (
    <div className="flex flex-col gap-4">
      <Dragger multiple accept={DOCUMENT_ACCEPT} showUploadList={false} disabled={isChecking || isCombining} beforeUpload={onFilesAddedHandler}>
        <div className="flex flex-col items-center gap-2 py-4">
          {isChecking || isCombining ? <Spin /> : <FilePlus size={ICON_SIZE} aria-hidden="true" />}
          <span className="font-medium">{title}</span>
          <span className="text-sm text-[color:var(--color-muted)]">{DOCUMENT_UPLOAD_COPY.dropHint}</span>
        </div>
      </Dragger>
      {pending !== null && (
        <PhotoOrderDialog
          pdfName={pending.pdf?.name ?? null}
          photos={pending.photos}
          onCancel={onCancelOrderHandler}
          onCombine={onCombineHandler}
          onKeepSeparate={onKeepSeparateHandler}
        />
      )}
      {notice !== null && <Alert type="error" showIcon title={notice} />}
      {rejected.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="m-0 text-sm font-medium">{DOCUMENT_UPLOAD_COPY.rejectedTitle}</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {rejected.map((file) => (
              <li key={file.key} className="flex flex-col text-sm">
                <span className="font-medium">{file.fileName}</span>
                <span className="text-[color:var(--color-danger)]">{file.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
