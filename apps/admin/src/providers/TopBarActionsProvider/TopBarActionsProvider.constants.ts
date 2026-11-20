import { createContext } from "react";

import type { TopBarActionsReadContextValue, TopBarActionsWriteContextValue } from "./TopBarActionsProvider.types";

export const TopBarActionsReadContext = createContext<TopBarActionsReadContextValue | null>(null);
export const TopBarActionsWriteContext = createContext<TopBarActionsWriteContextValue | null>(null);
