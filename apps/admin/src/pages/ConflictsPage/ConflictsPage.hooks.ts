import { useCallback, useMemo, useState } from "react";
import { skipToken, useQuery } from "@tanstack/react-query";
import { message } from "antd";
import { useSearchParams } from "react-router-dom";

import { REVIEW_DRAFT_QUERY_PARAM } from "~constants";
import { useCurrentSchool, useInvalidateDraftData, useLiveRowNames, usePermissions, useSetPageTitle } from "~hooks";
import { DRAFT_REFETCH_INTERVAL_MS, useDraftStatus } from "~providers";
import { DRAFT_QUERY_KEYS, getConflictedChanges, getLiveRows, resolveConflict } from "~services";

import { CONFLICTS_PAGE_COPY } from "./ConflictsPage.constants";
import { toConflictItems } from "./ConflictsPage.utils";
import type { ConflictChoiceEvent, ConflictChoices } from "./ConflictsPage.types";

// Which draft to show (an admin opens someone else's with ?draft=<id>; everyone else sees their own), what
// clashes in it, and the admin's choice per field. "Resolve all" settles them one after another.
export const useConflictsPage = () => {
  useSetPageTitle(CONFLICTS_PAGE_COPY.title);
  const [searchParams] = useSearchParams();
  const { school } = useCurrentSchool();
  const { draftId: ownDraftId } = useDraftStatus();
  const { can } = usePermissions();
  const rowNames = useLiveRowNames();
  const invalidate = useInvalidateDraftData();
  const [choices, setChoices] = useState<ConflictChoices>({});
  const [resolvedCount, setResolvedCount] = useState<number | null>(null);

  const schoolId = school?.id ?? "";
  const canResolve = can.publish();
  const requestedDraftId = searchParams.get(REVIEW_DRAFT_QUERY_PARAM);
  const draftId = canResolve && requestedDraftId !== null ? requestedDraftId : ownDraftId;

  const { data: conflicted, isLoading, isError } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.conflicts(draftId ?? ""),
    queryFn: draftId ? () => getConflictedChanges(draftId) : skipToken,
    refetchInterval: DRAFT_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });
  const changes = conflicted?.changes;
  const { data: liveRows } = useQuery({
    queryKey: DRAFT_QUERY_KEYS.conflictLiveRows(draftId ?? ""),
    queryFn: draftId && changes && changes.length > 0 ? () => getLiveRows({ schoolId, changes }) : skipToken,
  });

  const items = useMemo(
    () => (changes && liveRows ? toConflictItems({ changes, liveRows, rowNames }) : []),
    [changes, liveRows, rowNames],
  );
  const isAllChosen = items.length > 0 && items.every((item) => choices[item.key] !== undefined);

  const onChoiceChangeHandler = useCallback(
    (event: ConflictChoiceEvent) => {
      const { name, value } = event.target;
      if (value === undefined) return;
      setChoices((current) => ({ ...current, [name]: value }));
    },
    [],
  );

  const onResolveAllHandler = useCallback(async () => {
    setResolvedCount(0);
    try {
      for (const item of items) {
        const choice = choices[item.key];
        if (choice === undefined) continue;
        await resolveConflict({ changeId: item.changeId, choice });
        setResolvedCount((current) => (current ?? 0) + 1);
      }
      message.success(CONFLICTS_PAGE_COPY.resolved);
    } catch (error) {
      message.error(error instanceof Error ? error.message : CONFLICTS_PAGE_COPY.failed);
    } finally {
      setResolvedCount(null);
      setChoices({});
      await invalidate();
    }
  }, [items, choices, invalidate]);

  return {
    ownerName: conflicted?.ownerName ?? null,
    items,
    choices,
    canResolve,
    isLoading: draftId !== null && (isLoading || (items.length === 0 && changes !== undefined && changes.length > 0)),
    isError,
    isResolving: resolvedCount !== null,
    resolvedCount: resolvedCount ?? 0,
    isAllChosen,
    onChoiceChangeHandler,
    onResolveAllHandler,
  };
};
