import { useCallback, useMemo } from "react";

import { DraftContext, SaveStatusState } from "./DraftProvider.constants";
import type { DraftProviderProps } from "./DraftProvider.types";

// Stub: always idle with nothing pending. The autosave ticket (08) replaces this with the real store.
export const DraftProvider = (props: DraftProviderProps) => {
  const { children } = props;

  const onRetryHandler = useCallback(() => undefined, []);

  const value = useMemo(
    () => ({ status: SaveStatusState.Idle, pendingCount: 0, onRetryHandler }),
    [onRetryHandler],
  );

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
};
