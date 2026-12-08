import type { ReactNode } from "react";

// Opens a page's own section menu from the breadcrumb's current label (phones only).
export type TitleMenuHandler = () => void;

export interface TopBarActionsReadContextValue {
  topBarActions: ReactNode;
  titleMenuHandler: TitleMenuHandler | null;
}

export interface TopBarActionsWriteContextValue {
  setTopBarActions: (actions: ReactNode) => void;
  setTitleMenuHandler: (handler: TitleMenuHandler | null) => void;
}

export interface TopBarActionsProviderProps {
  children: ReactNode;
}
