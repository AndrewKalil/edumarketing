import { useCallback, useMemo, useState } from "react";
import { getPublishClosure } from "@edumarketing/domain";

import { getTransitiveDependents } from "../ReviewPage.utils";
import type { PendingUnselect, UseReviewSelectionOptions } from "../ReviewPage.types";

// All pending changes start selected; the state stores what was unselected, so changes that arrive later are selected too.
// Selecting pulls in what the change depends on; unselecting asks first when others depend on it.
export const useReviewSelection = (options: UseReviewSelectionOptions) => {
  const { pendingChanges } = options;
  const [excludedIds, setExcludedIds] = useState<string[]>([]);
  const [pendingUnselect, setPendingUnselect] = useState<PendingUnselect | null>(null);
  const [addedCount, setAddedCount] = useState(0);

  const selectedIds = useMemo(
    () => pendingChanges.map((change) => change.id).filter((id) => !excludedIds.includes(id)),
    [pendingChanges, excludedIds],
  );

  const onToggleSelectionHandler = useCallback(
    (changeId: string) => {
      setAddedCount(0);
      setPendingUnselect(null);

      if (!selectedIds.includes(changeId)) {
        const closure = getPublishClosure([...selectedIds, changeId], pendingChanges);
        setExcludedIds((current) => current.filter((id) => !closure.ids.includes(id)));
        setAddedCount(closure.added.length);
        return;
      }

      const dependentIds = getTransitiveDependents(changeId, pendingChanges)
        .map((dependent) => dependent.id)
        .filter((id) => selectedIds.includes(id));
      if (dependentIds.length === 0) {
        setExcludedIds((current) => [...current, changeId]);
        return;
      }
      setPendingUnselect({ changeId, dependentIds });
    },
    [selectedIds, pendingChanges],
  );

  const onConfirmUnselectHandler = useCallback(() => {
    if (!pendingUnselect) return;
    setExcludedIds((current) => [...current, pendingUnselect.changeId, ...pendingUnselect.dependentIds]);
    setPendingUnselect(null);
  }, [pendingUnselect]);

  const onCancelUnselectHandler = useCallback(() => setPendingUnselect(null), []);

  const onSelectAllHandler = useCallback(() => {
    setExcludedIds([]);
    setPendingUnselect(null);
    setAddedCount(0);
  }, []);

  // A whole item at once: select all of its changes (pulling in dependencies), or unselect them and everything built on them.
  const onToggleGroupHandler = useCallback(
    (changeIds: string[]) => {
      setAddedCount(0);
      setPendingUnselect(null);

      const isAllSelected = changeIds.every((id) => selectedIds.includes(id));
      if (!isAllSelected) {
        const closure = getPublishClosure([...selectedIds, ...changeIds], pendingChanges);
        setExcludedIds((current) => current.filter((id) => !closure.ids.includes(id)));
        setAddedCount(closure.added.length);
        return;
      }

      const dependentIds = changeIds.flatMap((changeId) =>
        getTransitiveDependents(changeId, pendingChanges).map((dependent) => dependent.id),
      );
      setExcludedIds((current) => [...new Set([...current, ...changeIds, ...dependentIds])]);
    },
    [selectedIds, pendingChanges],
  );

  // A publish the server refused for a missing dependency: select what it asked for.
  const onIncludeIdsHandler = useCallback((ids: string[]) => {
    setExcludedIds((current) => current.filter((id) => !ids.includes(id)));
  }, []);

  return {
    selectedIds,
    pendingUnselect,
    addedCount,
    onToggleSelectionHandler,
    onToggleGroupHandler,
    onConfirmUnselectHandler,
    onCancelUnselectHandler,
    onSelectAllHandler,
    onIncludeIdsHandler,
  };
};
