import { useCallback } from "react";
import { Button, Spin } from "antd";

import { BulkUploadFailure, BulkUploadStatus, GALLERY_UPLOAD_COPY } from "../GalleryPage.constants";
import { BulkUploadRetryButton } from "./BulkUploadRetryButton";
import type { BulkUploadProgressProps } from "./BulkUploadProgress.types";

// A compact list of the files being uploaded, with the reason for any that failed.
export const BulkUploadProgress = (props: BulkUploadProgressProps) => {
  const { items, onRetry, onClear } = props;

  const getStatusText = useCallback((status: BulkUploadStatus): string => {
    if (status === BulkUploadStatus.Uploading) return GALLERY_UPLOAD_COPY.uploading;
    if (status === BulkUploadStatus.Done) return GALLERY_UPLOAD_COPY.done;
    return GALLERY_UPLOAD_COPY.waiting;
  }, []);

  if (items.length === 0) return null;

  return (
    <section aria-label={GALLERY_UPLOAD_COPY.progressTitle} className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-3">
        <h3 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{GALLERY_UPLOAD_COPY.progressTitle}</h3>
        <Button type="text" onClick={onClear}>
          {GALLERY_UPLOAD_COPY.dismiss}
        </Button>
      </div>
      <ul className="m-0 flex max-h-56 list-none flex-col gap-1 overflow-y-auto p-0">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 text-sm">
            <span className="min-w-0 flex-1 truncate text-[color:var(--color-ink)]">{item.file.name}</span>
            {item.status === BulkUploadStatus.Failed && item.failure ? (
              <>
                <span role="alert" className="text-[color:var(--color-danger)]">
                  {GALLERY_UPLOAD_COPY.failure[item.failure]}
                </span>
                {item.failure === BulkUploadFailure.UploadFailed && (
                  <BulkUploadRetryButton itemId={item.id} onRetry={onRetry} />
                )}
              </>
            ) : (
              <span className="flex items-center gap-2 text-[color:var(--color-muted)]">
                {item.status === BulkUploadStatus.Uploading && <Spin size="small" />}
                {getStatusText(item.status)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};
