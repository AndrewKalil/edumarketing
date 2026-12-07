import { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";

import {
  deactivateUser,
  inviteUser,
  reactivateMember,
  updateMember,
  USERS_QUERY_KEYS,
} from "~services";
import type { InviteUserInput, SchoolUser, UpdateMemberInput } from "~services";

import { INVITE_STATUS_MESSAGES, USERS_PAGE_COPY } from "../UsersPage.constants";
import { getUserDisplayName } from "../UsersPage.utils";

// Access changes are security, not content: they apply at once and never go through a draft.
export const useUserMutations = () => {
  const queryClient = useQueryClient();

  const onSettled = useCallback(
    () => queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.all }),
    [queryClient],
  );
  const onError = useCallback((error: Error) => void message.error(error.message), []);

  const { mutateAsync: inviteAsync, isPending: isInvitePending } = useMutation({
    mutationFn: (input: InviteUserInput) => inviteUser(input).then((status) => ({ status, email: input.email })),
    onSuccess: ({ status, email }) => void message.success(INVITE_STATUS_MESSAGES[status](email)),
    onSettled,
  });

  const { mutate: updateAccess } = useMutation({
    mutationFn: (input: UpdateMemberInput) => updateMember(input),
    onSuccess: () => void message.success(USERS_PAGE_COPY.accessSaved),
    onError,
    onSettled,
  });

  const { mutate: turnOff, isPending: isTurnOffPending } = useMutation({
    mutationFn: (user: SchoolUser) => deactivateUser(user.memberId ?? "").then(() => user),
    onSuccess: (user) => void message.success(USERS_PAGE_COPY.turnedOff(getUserDisplayName(user))),
    onError,
    onSettled,
  });

  const { mutate: turnOn, isPending: isTurnOnPending } = useMutation({
    mutationFn: (user: SchoolUser) => reactivateMember(user.memberId ?? "").then(() => user),
    onSuccess: (user) => void message.success(USERS_PAGE_COPY.turnedOn(getUserDisplayName(user))),
    onError,
    onSettled,
  });

  return {
    inviteAsync,
    isInvitePending,
    updateAccess,
    turnOff,
    turnOn,
    isBusy: isTurnOffPending || isTurnOnPending,
  };
};
