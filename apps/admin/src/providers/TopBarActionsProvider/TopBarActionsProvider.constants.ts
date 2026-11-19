import { createContext } from "react";

import type { TopBarActionsContextValue } from "./TopBarActionsProvider.types";

export const TopBarActionsContext = createContext<TopBarActionsContextValue | null>(null);
