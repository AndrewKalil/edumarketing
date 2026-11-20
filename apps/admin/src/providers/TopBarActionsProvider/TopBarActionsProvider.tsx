import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import { TopBarActionsReadContext, TopBarActionsWriteContext } from "./TopBarActionsProvider.constants";
import type { TopBarActionsProviderProps } from "./TopBarActionsProvider.types";

export const TopBarActionsProvider = (props: TopBarActionsProviderProps) => {
  const { children } = props;
  const [topBarActions, setTopBarActions] = useState<ReactNode>(null);
  // Split read/write so setters (pages) never re-render when topBarActions state changes.
  const readValue = useMemo(() => ({ topBarActions }), [topBarActions]);
  const writeValue = useMemo(() => ({ setTopBarActions }), []);

  return (
    <TopBarActionsWriteContext.Provider value={writeValue}>
      <TopBarActionsReadContext.Provider value={readValue}>
        {children}
      </TopBarActionsReadContext.Provider>
    </TopBarActionsWriteContext.Provider>
  );
};
