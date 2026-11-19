import { useCallback } from "react";
import { useDisclosure } from "@kalortech/shared-logic";
import { useNavigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useDraftActions } from "~hooks";

import type { UseReviewLifecycleOptions } from "../ReviewPage.types";

// Submit (owner), and Send back / Discard (reviewing admin): the modals and what happens after each.
// After the reviewer is done with a draft the screen has nothing left to show, so it returns to Approvals.
export const useReviewLifecycle = (options: UseReviewLifecycleOptions) => {
  const { review, isReviewer } = options;
  const navigate = useNavigate();
  const { onSubmitHandler, onSendBackHandler, onDiscardHandler, isPending } = useDraftActions();
  const submitModal = useDisclosure();
  const sendBackModal = useDisclosure();
  const discardModal = useDisclosure();
  const { onCloseHandler: onCloseSubmitHandler } = submitModal;
  const { onCloseHandler: onCloseSendBackHandler } = sendBackModal;
  const { onCloseHandler: onCloseDiscardHandler } = discardModal;
  const draftId = review?.draftId ?? null;

  const onGoToApprovalsHandler = useCallback(() => navigate(`../${SchoolRoutePath.Approvals}`), [navigate]);

  const onSubmitConfirmHandler = useCallback(
    async (note: string) => {
      if (!draftId) return;
      const isDone = await onSubmitHandler({ draftId, note });
      if (isDone) onCloseSubmitHandler();
    },
    [draftId, onSubmitHandler, onCloseSubmitHandler],
  );

  const onSendBackConfirmHandler = useCallback(
    async (note: string) => {
      if (!draftId) return;
      const isDone = await onSendBackHandler({ draftId, note });
      if (!isDone) return;
      onCloseSendBackHandler();
      onGoToApprovalsHandler();
    },
    [draftId, onSendBackHandler, onCloseSendBackHandler, onGoToApprovalsHandler],
  );

  const onDiscardConfirmHandler = useCallback(async () => {
    if (!draftId) return;
    const isDone = await onDiscardHandler(draftId);
    if (!isDone) return;
    onCloseDiscardHandler();
    if (isReviewer) onGoToApprovalsHandler();
  }, [draftId, isReviewer, onDiscardHandler, onCloseDiscardHandler, onGoToApprovalsHandler]);

  return {
    isLifecyclePending: isPending,
    isSubmitOpen: submitModal.isOpen,
    onSubmitOpenHandler: submitModal.onOpenHandler,
    onSubmitCancelHandler: onCloseSubmitHandler,
    onSubmitConfirmHandler,
    isSendBackOpen: sendBackModal.isOpen,
    onSendBackOpenHandler: sendBackModal.onOpenHandler,
    onSendBackCancelHandler: onCloseSendBackHandler,
    onSendBackConfirmHandler,
    isDiscardOpen: discardModal.isOpen,
    onDiscardOpenHandler: discardModal.onOpenHandler,
    onDiscardCancelHandler: onCloseDiscardHandler,
    onDiscardConfirmHandler,
  };
};
