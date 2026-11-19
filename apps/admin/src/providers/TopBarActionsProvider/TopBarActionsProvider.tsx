import { useMemo, useState } from "react";
import type { ReactNode } from "react";

import { TopBarActionsContext } from "./TopBarActionsProvider.constants";
import type { TopBarActionsProviderProps } from "./TopBarActionsProvider.types";

export const TopBarActionsProvider = (props: TopBarActionsProviderProps) => {
  const { children } = props;
  const [topBarActions, setTopBarActions] = useState<ReactNode>(null);
  const value = useMemo(() => ({ topBarActions, setTopBarActions }), [topBarActions]);

  return <TopBarActionsContext.Provider value={value}>{children}</TopBarActionsContext.Provider>;
};
