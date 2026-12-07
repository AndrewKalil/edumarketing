import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";

import { markMessageHandled, markMessageUnhandled, MESSAGES_QUERY_KEYS } from "~services";

import { MESSAGES_PAGE_COPY } from "../MessagesPage.constants";

// Handled state is operational data, not a draft: it applies at once and refreshes the list and the unread badge.
export const useMessageMutations = () => {
  const queryClient = useQueryClient();
  const onSettled = () => queryClient.invalidateQueries({ queryKey: MESSAGES_QUERY_KEYS.all });
  const onError = (error: Error) => void message.error(error.message);

  const { mutate: markHandled, isPending: isMarkHandledPending } = useMutation({
    mutationFn: markMessageHandled,
    onSuccess: () => void message.success(MESSAGES_PAGE_COPY.markedHandled),
    onError,
    onSettled,
  });

  const { mutate: markUnhandled, isPending: isMarkUnhandledPending } = useMutation({
    mutationFn: markMessageUnhandled,
    onSuccess: () => void message.success(MESSAGES_PAGE_COPY.markedUnhandled),
    onError,
    onSettled,
  });

  return { markHandled, markUnhandled, isBusy: isMarkHandledPending || isMarkUnhandledPending };
};
