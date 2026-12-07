import { useMemo } from "react";
import { skipToken, useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { getMessages, MESSAGES_QUERY_KEYS } from "~services";

import { sortMessagesUnreadFirst } from "../MessagesPage.utils";
import { useMessageMutations } from "./useMessageMutations";
import { useMessagesParams } from "./useMessagesParams";

export const useMessagesPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id;
  const { filter, openId, setFilter, openMessage, closeMessage } = useMessagesParams();
  const mutations = useMessageMutations();

  const { data, isLoading, isError } = useQuery({
    queryKey: MESSAGES_QUERY_KEYS.list(schoolId, filter),
    queryFn: schoolId ? () => getMessages({ schoolId, filter }) : skipToken,
    refetchOnWindowFocus: false,
  });

  const messages = useMemo(() => sortMessagesUnreadFirst(data ?? []), [data]);
  const openMessageRow = useMemo(
    () => messages.find((row) => row.id === openId) ?? null,
    [messages, openId],
  );

  return {
    schoolName: school?.name ?? "",
    timezone: school?.timezone ?? "UTC",
    filter,
    messages,
    openMessageRow,
    isLoading,
    isError,
    mutations,
    setFilter,
    openMessage,
    closeMessage,
  };
};
