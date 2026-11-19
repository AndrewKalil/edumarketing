import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { useTopBarActions } from "./useTopBarActions";

// Push primary actions into the sticky topbar. Clears on unmount so stale actions never persist.
// Uses a ref so the effect only runs once per mount/unmount, avoiding infinite re-renders from
// inline JSX callers (JSX elements are new objects on every render).
export const useSetTopBarActions = (actions: ReactNode) => {
  const { setTopBarActions } = useTopBarActions();
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  useEffect(() => {
    setTopBarActions(actionsRef.current);
    return () => setTopBarActions(null);
    // actionsRef.current always has the latest value without triggering re-renders.
     
  }, [setTopBarActions]);
};
