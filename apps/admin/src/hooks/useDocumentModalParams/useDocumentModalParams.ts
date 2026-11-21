import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { DOCUMENT_EDIT_PARAM, DOCUMENT_ID_SEPARATOR, DOCUMENT_SETUP_PARAM } from "~constants";

// Opening and closing the document modal is just URL state, so a link from Review or an announcement can open it.
export const useDocumentModalParams = () => {
  const [, setSearchParams] = useSearchParams();

  const openEdit = useCallback(
    (documentId: string) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.delete(DOCUMENT_SETUP_PARAM);
        next.set(DOCUMENT_EDIT_PARAM, documentId);
        return next;
      }),
    [setSearchParams],
  );

  const openSetup = useCallback(
    (documentIds: string[]) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.delete(DOCUMENT_EDIT_PARAM);
        if (documentIds.length > 0) next.set(DOCUMENT_SETUP_PARAM, documentIds.join(DOCUMENT_ID_SEPARATOR));
        return next;
      }),
    [setSearchParams],
  );

  const close = useCallback(
    () =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.delete(DOCUMENT_SETUP_PARAM);
          next.delete(DOCUMENT_EDIT_PARAM);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return { openEdit, openSetup, close };
};
