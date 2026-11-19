import { useCallback, useMemo, useState } from "react";
import { DraftStatus } from "@edumarketing/domain";
import { useTenant } from "@kalortech/shared-components";
import { skipToken, useQuery, useQueryClient } from "@tanstack/react-query";

import { DRAFT_QUERY_KEYS, getLockStatus } from "~services";
import type { LockLostReason } from "~services";

import { DRAFT_REFETCH_INTERVAL_MS, useDraftStatus } from "../DraftProvider";
import { EditLockContext, LockState } from "./EditLockProvider.constants";
import { getLockState, getMinutesLeft, toTimestamp } from "./EditLockProvider.utils";
import { useEditLockActions } from "./hooks/useEditLockActions";
import { useLockCountdown } from "./hooks/useLockCountdown";
import type { EditLockProviderProps } from "./EditLockProvider.types";

// Who is editing this school right now, polled every 30 s and on focus. Lives inside DraftProvider
// because read-only also depends on my draft's status.
export const EditLockProvider = (props: EditLockProviderProps) => {
  const { children } = props;
  const { tenant } = useTenant();
  const queryClient = useQueryClient();
  const { draftStatus } = useDraftStatus();
  const schoolId = tenant?.id ?? null;

  const { data: status, dataUpdatedAt } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.lock(schoolId ?? ""),
    queryFn: schoolId ? () => getLockStatus(schoolId) : skipToken,
    refetchInterval: DRAFT_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });

  const lockState = getLockState(status ?? null);
  const expiresAt = lockState === LockState.Free ? null : (status?.expiresAt ?? null);
  const expiresAtMs = toTimestamp(expiresAt);
  const holderName = lockState === LockState.Free ? null : (status?.heldByName ?? null);

  // My lock just ran out: ask the server instead of waiting for the next poll.
  const onExpiredHandler = useCallback(() => {
    if (schoolId) void queryClient.invalidateQueries({ queryKey: DRAFT_QUERY_KEYS.lock(schoolId) });
  }, [queryClient, schoolId]);

  const tickedNowMs = useLockCountdown({
    isMine: lockState === LockState.Mine,
    expiresAtMs,
    onExpired: onExpiredHandler,
  });
  const minutesLeft = getMinutesLeft({ expiresAtMs, nowMs: Math.max(tickedNowMs, dataUpdatedAt) });

  // A lost lock only matters while my draft is still open for editing.
  const lostReason: LockLostReason | null =
    draftStatus === DraftStatus.Open ? (status?.lostReason ?? null) : null;
  const [dismissedReason, setDismissedReason] = useState<LockLostReason | null>(null);
  if (lostReason === null && dismissedReason !== null) setDismissedReason(null);

  const onDismissLostHandler = useCallback(() => setDismissedReason(lostReason), [lostReason]);
  const { onDoneEditingHandler, onTakeOverHandler, onContinueEditingHandler, isPending } =
    useEditLockActions({ schoolId, onContinued: onDismissLostHandler });

  const value = useMemo(
    () => ({
      lockState,
      holderName,
      expiresAt,
      minutesLeft,
      lostReason,
      isLostModalOpen: lostReason !== null && dismissedReason !== lostReason,
      isPending,
      onDoneEditingHandler,
      onTakeOverHandler,
      onContinueEditingHandler,
      onDismissLostHandler,
    }),
    [
      lockState,
      holderName,
      expiresAt,
      minutesLeft,
      lostReason,
      dismissedReason,
      isPending,
      onDoneEditingHandler,
      onTakeOverHandler,
      onContinueEditingHandler,
      onDismissLostHandler,
    ],
  );

  return <EditLockContext.Provider value={value}>{children}</EditLockContext.Provider>;
};
