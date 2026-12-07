import { useCallback, useMemo, useState } from "react";

import { CHECKLIST_HIDDEN_VALUE } from "../FirstRunChecklist.constants";
import { getHiddenStorageKey } from "../FirstRunChecklist.utils";
import type { ChecklistHiddenKeyOptions } from "../FirstRunChecklist.types";

const readHidden = (storageKey: string): boolean => {
  try {
    return window.localStorage.getItem(storageKey) === CHECKLIST_HIDDEN_VALUE;
  } catch {
    return false;
  }
};

const writeHidden = (storageKey: string, isHidden: boolean): void => {
  try {
    if (isHidden) window.localStorage.setItem(storageKey, CHECKLIST_HIDDEN_VALUE);
    else window.localStorage.removeItem(storageKey);
  } catch {
    // Storage is blocked: the in-memory override below still works for this visit.
  }
};

// Per viewer and per school. Falls back to in-memory state when localStorage is unavailable.
export const useHideChecklist = (options: ChecklistHiddenKeyOptions) => {
  const storageKey = getHiddenStorageKey(options);
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  const isHidden = useMemo(() => overrides[storageKey] ?? readHidden(storageKey), [overrides, storageKey]);

  const onHideHandler = useCallback(() => {
    writeHidden(storageKey, true);
    setOverrides((current) => ({ ...current, [storageKey]: true }));
  }, [storageKey]);

  const onRestoreHandler = useCallback(() => {
    writeHidden(storageKey, false);
    setOverrides((current) => ({ ...current, [storageKey]: false }));
  }, [storageKey]);

  return { isHidden, onHideHandler, onRestoreHandler };
};
