import { useCallback } from "react";

import { useDraftActions } from "~hooks";
import { useDraftStatus } from "~providers";

export const useSentBackBanner = () => {
  const { draftId, reviewNote } = useDraftStatus();
  const { onDismissNoteHandler, isPending } = useDraftActions();

  const onDismissClickHandler = useCallback(async () => {
    if (draftId) await onDismissNoteHandler(draftId);
  }, [draftId, onDismissNoteHandler]);

  return { reviewNote: reviewNote ?? "", isPending, onDismissClickHandler };
};
