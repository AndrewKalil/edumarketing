import { useMemo } from "react";
import { applyDraftChanges } from "@edumarketing/domain";
import type { DraftOverlayRow } from "@edumarketing/domain";

import { useDraftStatus } from "./useDraftStatus";
import type { UseOverlayRowsOptions } from "../DraftProvider.types";

// Live rows + my draft (including edits still being saved) = what the screen shows.
export const useOverlayRows = <TRow extends object>(
  options: UseOverlayRowsOptions<TRow>,
): DraftOverlayRow<TRow>[] => {
  const { liveRows, tableName, keyField } = options;
  const { overlayChanges } = useDraftStatus();

  return useMemo(
    () => applyDraftChanges<TRow>({ liveRows, changes: overlayChanges, tableName, keyField }),
    [liveRows, overlayChanges, tableName, keyField],
  );
};
