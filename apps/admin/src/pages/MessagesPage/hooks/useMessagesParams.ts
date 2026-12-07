import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { MessageFilter } from "~services";

import { DEFAULT_MESSAGE_FILTER, MESSAGES_PARAMS } from "../MessagesPage.constants";

const parseFilter = (value: string | null): MessageFilter =>
  Object.values(MessageFilter).find((filter) => filter === value) ?? DEFAULT_MESSAGE_FILTER;

// The filter and the open message are URL state, so a link from the dashboard can land on the right list.
export const useMessagesParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilter = useCallback(
    (filter: MessageFilter) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        if (filter === DEFAULT_MESSAGE_FILTER) next.delete(MESSAGES_PARAMS.filter);
        else next.set(MESSAGES_PARAMS.filter, filter);
        next.delete(MESSAGES_PARAMS.open);
        return next;
      }),
    [setSearchParams],
  );

  const openMessage = useCallback(
    (messageId: string) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set(MESSAGES_PARAMS.open, messageId);
        return next;
      }),
    [setSearchParams],
  );

  const closeMessage = useCallback(
    () =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.delete(MESSAGES_PARAMS.open);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return {
    filter: parseFilter(searchParams.get(MESSAGES_PARAMS.filter)),
    openId: searchParams.get(MESSAGES_PARAMS.open),
    setFilter,
    openMessage,
    closeMessage,
  };
};
