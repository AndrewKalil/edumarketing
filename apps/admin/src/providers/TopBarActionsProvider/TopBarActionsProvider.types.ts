import type { ReactNode } from "react";

export interface TopBarActionsContextValue {
  topBarActions: ReactNode;
  setTopBarActions: (actions: ReactNode) => void;
}

export interface TopBarActionsProviderProps {
  children: ReactNode;
}
