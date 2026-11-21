import { useCallback } from "react";
import { Spin } from "antd";
import { FileText } from "lucide-react";

import { DocumentStatusBadge } from "~components";
import { DocumentUploadStatus } from "~constants";
import { formatBytes } from "~utils";

import { DOCUMENTS_PAGE_COPY } from "../../DocumentsPage.constants";
import { DocumentCardMenu } from "./DocumentCardMenu";
import { DocumentIncompleteIcon } from "./DocumentIncompleteIcon";
import type { DocumentCardProps } from "../../DocumentsPage.types";

const ICON_SIZE = 18;

// One document as a flat card. The name is the main click target and stretches over the card; the warning
// icon and the menu sit above it so they stay clickable.
export const DocumentCard = (props: DocumentCardProps) => {
  const { entry, yearLabel, usedByCount, upload, onOpen, onDuplicated } = props;
  const { document, sizeBytes, status, isIncomplete, missingFields } = entry;
  const { id, name, grade } = document;

  const onOpenHandler = useCallback(() => onOpen(id), [onOpen, id]);
  const isUploading = upload?.status === DocumentUploadStatus.Uploading;
  const hasUploadFailed = upload?.status === DocumentUploadStatus.Failed;
  const gradeYear = [grade, yearLabel].filter(Boolean).join(" · ");

  return (
    <article className="relative flex flex-col gap-2 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] p-4 transition-colors duration-100 hover:bg-[color:var(--color-tint-hover)] motion-reduce:transition-none">
      <div className="flex items-start gap-3">
        <FileText size={ICON_SIZE} aria-hidden="true" className="mt-0.5 shrink-0 text-[color:var(--color-muted)]" />
        <button
          type="button"
          className="min-w-0 flex-1 cursor-pointer border-0 bg-transparent p-0 text-left font-medium text-[color:var(--color-ink)] after:absolute after:inset-0 after:content-['']"
          onClick={onOpenHandler}
        >
          <span className="block truncate">{name || DOCUMENTS_PAGE_COPY.untitled}</span>
        </button>
        <div className="relative z-10 flex items-center gap-1">
          {isUploading && <Spin size="small" aria-label={DOCUMENTS_PAGE_COPY.uploading} />}
          {!isUploading && isIncomplete && (
            <DocumentIncompleteIcon
              messages={hasUploadFailed && upload.errorMessage !== null ? [upload.errorMessage, ...missingFields] : missingFields}
              onOpen={onOpenHandler}
            />
          )}
          <DocumentCardMenu entry={entry} onDuplicated={onDuplicated} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pl-[30px] text-sm text-[color:var(--color-muted)]">
        {gradeYear !== "" && <span>{gradeYear}</span>}
        <span>{isUploading ? DOCUMENTS_PAGE_COPY.uploading : sizeBytes === null ? DOCUMENTS_PAGE_COPY.noSize : formatBytes(sizeBytes)}</span>
        <DocumentStatusBadge status={status} />
      </div>
      {usedByCount > 0 && (
        <p className="m-0 pl-[30px] text-sm text-[color:var(--color-muted)]">
          Used by {usedByCount} {usedByCount === 1 ? "announcement" : "announcements"}
        </p>
      )}
    </article>
  );
};
