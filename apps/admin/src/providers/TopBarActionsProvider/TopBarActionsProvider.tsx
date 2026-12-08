import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { TopBarActionsReadContext, TopBarActionsWriteContext } from "./TopBarActionsProvider.constants";
import type { TitleMenuHandler, TopBarActionsProviderProps } from "./TopBarActionsProvider.types";

export const TopBarActionsProvider = (props: TopBarActionsProviderProps) => {
  const { children } = props;
  const [topBarActions, setTopBarActions] = useState<ReactNode>(null);
  const [titleMenuHandler, setTitleMenuHandlerState] = useState<TitleMenuHandler | null>(null);
  // A function in state must be wrapped, or React calls it as an updater.
  const setTitleMenuHandler = useCallback(
    (handler: TitleMenuHandler | null) => setTitleMenuHandlerState(() => handler),
    [],
  );
  // Split read/write so setters (pages) never re-render when topBarActions state changes.
  const readValue = useMemo(() => ({ topBarActions, titleMenuHandler }), [topBarActions, titleMenuHandler]);
  const writeValue = useMemo(() => ({ setTopBarActions, setTitleMenuHandler }), [setTitleMenuHandler]);

  return (
    <TopBarActionsWriteContext.Provider value={writeValue}>
      <TopBarActionsReadContext.Provider value={readValue}>
        {children}
      </TopBarActionsReadContext.Provider>
    </TopBarActionsWriteContext.Provider>
  );
};
