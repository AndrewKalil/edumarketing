import type { ReactNode } from "react";

export interface TopBarActionsReadContextValue {
  topBarActions: ReactNode;
}

export interface TopBarActionsWriteContextValue {
  setTopBarActions: (actions: ReactNode) => void;
}

export interface TopBarActionsProviderProps {
  children: ReactNode;
}
