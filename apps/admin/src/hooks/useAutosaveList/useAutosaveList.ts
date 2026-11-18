import { useCallback } from "react";

import { useDraftStatus } from "~providers";

import { toFieldChangeInputs, toReorderChangeInputs } from "./useAutosaveList.utils";
import type { AutosaveFieldChange, ReorderOptions } from "./useAutosaveList.types";

// Multi-field saves: modal confirm and drag-and-drop reorder. Each is one atomic batch.
export const useAutosaveList = () => {
  const { enqueue } = useDraftStatus();

  const commitAll = useCallback(
    (fields: AutosaveFieldChange[]) => {
      const changes = toFieldChangeInputs(fields);
      if (changes.length > 0) enqueue({ changes, isBatch: true });
    },
    [enqueue],
  );

  const reorder = useCallback(
    (options: ReorderOptions) => {
      const changes = toReorderChangeInputs(options);
      if (changes.length > 0) enqueue({ changes, isBatch: true });
    },
    [enqueue],
  );

  return { commitAll, reorder };
};
