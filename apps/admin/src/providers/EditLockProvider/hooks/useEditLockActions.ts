import { useCallback } from "react";
import { DraftErrorCode, getDraftErrorCode } from "@edumarketing/domain";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";

import {
  ACTIVITY_QUERY_KEYS,
  DASHBOARD_QUERY_KEYS,
  DRAFT_QUERY_KEYS,
  acquireLock,
  getLockStatus,
  releaseLock,
  takeOverLock,
} from "~services";

import { EDIT_LOCK_COPY } from "../EditLockProvider.constants";
import type { UseEditLockActionsOptions } from "../EditLockProvider.types";

// The three lock actions. Each one refreshes what the lock changes; failures speak through `message`.
export const useEditLockActions = (options: UseEditLockActionsOptions) => {
  const { schoolId, onContinued } = options;
  const queryClient = useQueryClient();
  const scope = schoolId ?? "";

  const releaseMutation = useMutation({
    mutationFn: () => releaseLock(scope),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.lock(scope) }),
    onError: () => message.error(EDIT_LOCK_COPY.releaseFailed),
  });

  const takeOverMutation = useMutation({
    mutationFn: () => takeOverLock(scope),
    onSuccess: async () => {
      message.success(EDIT_LOCK_COPY.tookOver);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: DASHBOARD_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: ACTIVITY_QUERY_KEYS.all }),
      ]);
    },
    onError: () => message.error(EDIT_LOCK_COPY.takeOverFailed),
  });

  const continueMutation = useMutation({
    mutationFn: () => acquireLock(scope),
    onSuccess: async () => {
      onContinued();
      await queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.all });
    },
    onError: async (error: Error) => {
      if (getDraftErrorCode(error) !== DraftErrorCode.Locked) {
        message.error(EDIT_LOCK_COPY.continueFailed);
        return;
      }
      const status = await queryClient.fetchQuery({
        queryKey: DRAFT_QUERY_KEYS.lock(scope),
        queryFn: () => getLockStatus(scope),
        staleTime: 0,
      });
      message.info(`${status?.heldByName ?? EDIT_LOCK_COPY.someone} ${EDIT_LOCK_COPY.editingNow}`);
    },
  });

  const onDoneEditingHandler = useCallback(async () => {
    await releaseMutation.mutateAsync().catch(() => undefined);
  }, [releaseMutation]);

  const onTakeOverHandler = useCallback(
    () =>
      takeOverMutation
        .mutateAsync()
        .then(() => true)
        .catch(() => false),
    [takeOverMutation],
  );

  const onContinueEditingHandler = useCallback(
    () =>
      continueMutation
        .mutateAsync()
        .then(() => true)
        .catch(() => false),
    [continueMutation],
  );

  return {
    onDoneEditingHandler,
    onTakeOverHandler,
    onContinueEditingHandler,
    isPending: releaseMutation.isPending || takeOverMutation.isPending || continueMutation.isPending,
  };
};
