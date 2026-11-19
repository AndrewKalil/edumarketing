import { useCallback } from "react";
import { formatDate, useDisclosure } from "@kalortech/shared-logic";

import { useDraftActions } from "~hooks";
import { useDraftStatus } from "~providers";

import { CONFLICT_COPY } from "./ConflictBanner.constants";

export const useConflictBanner = () => {
  const { draftId, updatedAt } = useDraftStatus();
  const { onDiscardHandler, isPending } = useDraftActions();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const onConfirmHandler = useCallback(async () => {
    if (!draftId) return;
    const isDiscarded = await onDiscardHandler(draftId);
    if (isDiscarded) onCloseHandler();
  }, [draftId, onDiscardHandler, onCloseHandler]);

  const published = updatedAt ? `changes published on ${formatDate(updatedAt)}` : CONFLICT_COPY.unknownDate;

  return {
    title: `This draft clashes with ${published}. Ask a school admin for help, or start from scratch.`,
    isOpen,
    isPending,
    onOpenHandler,
    onCloseHandler,
    onConfirmHandler,
  };
};
