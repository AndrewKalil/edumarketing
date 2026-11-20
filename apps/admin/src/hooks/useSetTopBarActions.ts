import { useContext, useEffect } from "react";
import type { ReactNode } from "react";

import { TopBarActionsWriteContext } from "~providers";

// Push primary actions into the sticky topbar. Clears on unmount so stale actions never persist.
// Reads from the write-only split context so this hook never subscribes to topBarActions state —
// pages calling this hook do not re-render when the topbar content changes.
export const useSetTopBarActions = (actions: ReactNode) => {
  const ctx = useContext(TopBarActionsWriteContext);
  if (!ctx) throw new Error("useSetTopBarActions must be used inside TopBarActionsProvider");
  const { setTopBarActions } = ctx;

  useEffect(() => {
    setTopBarActions(actions);
    return () => setTopBarActions(null);
  }, [setTopBarActions, actions]);
};
