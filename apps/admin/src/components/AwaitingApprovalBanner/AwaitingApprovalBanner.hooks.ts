import { useCallback } from "react";

import { useDraftActions } from "~hooks";
import { useDraftStatus } from "~providers";

export const useAwaitingApprovalBanner = () => {
  const { draftId } = useDraftStatus();
  const { onRecallHandler, isPending } = useDraftActions();

  const onRecallClickHandler = useCallback(async () => {
    if (draftId) await onRecallHandler(draftId);
  }, [draftId, onRecallHandler]);

  return { isPending, onRecallClickHandler };
};
