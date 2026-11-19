import { useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";

import {
  discardDraft,
  dismissReviewNote,
  recallDraft,
  sendBackDraft,
  submitDraft,
} from "~services";
import type { SendBackDraftInput, SubmitDraftInput } from "~services";

import { useInvalidateDraftData } from "../useInvalidateDraftData";
import { DRAFT_ACTION_COPY } from "./useDraftActions.constants";
import { getDraftActionErrorMessage } from "./useDraftActions.utils";

// Submit, recall, send back, discard and dismiss: each refreshes the draft, dashboard and activity data and
// reports success or failure through `message`. Handlers resolve to true when the action went through.
export const useDraftActions = () => {
  const invalidate = useInvalidateDraftData();
  const onError = (error: Error) => message.error(getDraftActionErrorMessage(error));

  const submitMutation = useMutation({
    mutationFn: submitDraft,
    onSuccess: async () => {
      message.success(DRAFT_ACTION_COPY.submitted);
      await invalidate();
    },
    onError,
  });
  const recallMutation = useMutation({
    mutationFn: recallDraft,
    onSuccess: async () => {
      message.success(DRAFT_ACTION_COPY.recalled);
      await invalidate();
    },
    onError,
  });
  const sendBackMutation = useMutation({
    mutationFn: sendBackDraft,
    onSuccess: async () => {
      message.success(DRAFT_ACTION_COPY.sentBack);
      await invalidate();
    },
    onError,
  });
  const discardMutation = useMutation({
    mutationFn: discardDraft,
    onSuccess: async () => {
      message.success(DRAFT_ACTION_COPY.discarded);
      await invalidate();
    },
    onError,
  });
  const dismissMutation = useMutation({
    mutationFn: dismissReviewNote,
    onSuccess: invalidate,
    onError,
  });

  const onSubmitHandler = useCallback(
    (input: SubmitDraftInput) => submitMutation.mutateAsync(input).then(() => true, () => false),
    [submitMutation],
  );
  const onRecallHandler = useCallback(
    (draftId: string) => recallMutation.mutateAsync(draftId).then(() => true, () => false),
    [recallMutation],
  );
  const onSendBackHandler = useCallback(
    (input: SendBackDraftInput) => sendBackMutation.mutateAsync(input).then(() => true, () => false),
    [sendBackMutation],
  );
  const onDiscardHandler = useCallback(
    (draftId: string) => discardMutation.mutateAsync(draftId).then(() => true, () => false),
    [discardMutation],
  );
  const onDismissNoteHandler = useCallback(
    (draftId: string) => dismissMutation.mutateAsync(draftId).then(() => true, () => false),
    [dismissMutation],
  );

  return {
    onSubmitHandler,
    onRecallHandler,
    onSendBackHandler,
    onDiscardHandler,
    onDismissNoteHandler,
    isPending:
      submitMutation.isPending ||
      recallMutation.isPending ||
      sendBackMutation.isPending ||
      discardMutation.isPending ||
      dismissMutation.isPending,
  };
};
