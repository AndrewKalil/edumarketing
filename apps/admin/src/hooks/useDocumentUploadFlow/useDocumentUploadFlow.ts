import { useCallback, useState } from "react";

import { useDocumentModalParams } from "../useDocumentModalParams";
import { useDocumentUploads } from "../useDocumentUploads";
import type { DroppedDocument } from "../useDocumentUploads";
import type { UseDocumentUploadFlowResult } from "./useDocumentUploadFlow.types";

// Everything a screen needs to drop PDFs: the upload dialog state, the background uploads and the setup modal link.
// Used by the Documents page and the Lunch page.
export const useDocumentUploadFlow = (): UseDocumentUploadFlowResult => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const { openSetup } = useDocumentModalParams();
  const { uploads, start, retry } = useDocumentUploads();

  const onUploadOpenHandler = useCallback(() => setIsUploadOpen(true), []);
  const onUploadCloseHandler = useCallback(() => setIsUploadOpen(false), []);

  const onDroppedHandler = useCallback(
    (items: DroppedDocument[]) => {
      setIsUploadOpen(false);
      start(items);
      openSetup(items.map((item) => item.documentId));
    },
    [start, openSetup],
  );

  return { isUploadOpen, onUploadOpenHandler, onUploadCloseHandler, onDroppedHandler, uploads, onRetryUploadHandler: retry };
};
