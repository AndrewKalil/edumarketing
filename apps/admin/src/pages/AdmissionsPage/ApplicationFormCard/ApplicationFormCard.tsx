import { DocumentType } from "@edumarketing/domain";
import { Button, Tooltip } from "antd";
import { FileText, FileUp, Upload } from "lucide-react";

import {
  CardSection,
  DocumentSetupDialog,
  DocumentStatusBadge,
  DocumentUploadDialog,
  RepeaterEmptyState,
} from "~components";
import { formatBytes } from "~utils";

import { APPLICATION_FORM_COPY, APPLICATION_FORM_ICON_SIZE } from "../AdmissionsPage.constants";
import { useApplicationFormCard } from "./ApplicationFormCard.hooks";

// The one application form parents download. It is a normal document of its own type, so uploading and replacing
// reuse the Documents page dialogs.
export const ApplicationFormCard = () => {
  const {
    form,
    canUpload,
    currentYearId,
    isUploadOpen,
    uploads,
    onUploadOpenHandler,
    onUploadCloseHandler,
    onDroppedHandler,
    onRetryUploadHandler,
    onReplaceHandler,
    onRemoveHandler,
  } = useApplicationFormCard();

  return (
    <CardSection
      title={APPLICATION_FORM_COPY.title}
      description={APPLICATION_FORM_COPY.description}
      action={
        form === null && canUpload ? (
          <Tooltip title={APPLICATION_FORM_COPY.upload}>
            <Button
              type="text"
              aria-label={APPLICATION_FORM_COPY.upload}
              icon={<Upload size={APPLICATION_FORM_ICON_SIZE} aria-hidden="true" />}
              onClick={onUploadOpenHandler}
            />
          </Tooltip>
        ) : null
      }
    >
      {form === null ? (
        <RepeaterEmptyState
          title={APPLICATION_FORM_COPY.emptyTitle}
          hint={APPLICATION_FORM_COPY.emptyHint}
          icon={<FileUp size={APPLICATION_FORM_ICON_SIZE + 2} />}
        />
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <FileText
              size={APPLICATION_FORM_ICON_SIZE * 2}
              aria-hidden="true"
              className="shrink-0 text-[color:var(--color-primary)]"
            />
            <div className="flex min-w-[10rem] flex-1 flex-col">
              <span className="break-words font-semibold text-[color:var(--color-ink)]">
                {form.document.name || APPLICATION_FORM_COPY.untitled}
              </span>
              <span className="flex flex-wrap items-center gap-2 text-sm text-[color:var(--color-muted)]">
                {form.sizeBytes === null ? APPLICATION_FORM_COPY.noSize : formatBytes(form.sizeBytes)}
                <DocumentStatusBadge status={form.status} />
              </span>
            </div>
            {canUpload && (
              <div className="flex gap-2">
                <Button onClick={onReplaceHandler}>{APPLICATION_FORM_COPY.replace}</Button>
                <Button onClick={onRemoveHandler}>{APPLICATION_FORM_COPY.remove}</Button>
              </div>
            )}
          </div>
          <p className="m-0 text-xs text-[color:var(--color-muted)]">{APPLICATION_FORM_COPY.help}</p>
        </div>
      )}
      <DocumentUploadDialog
        isOpen={isUploadOpen}
        defaultYearId={currentYearId}
        presetType={DocumentType.ApplicationForm}
        onClose={onUploadCloseHandler}
        onDropped={onDroppedHandler}
      />
      <DocumentSetupDialog uploads={uploads} onRetryUpload={onRetryUploadHandler} />
    </CardSection>
  );
};
