import { createContext } from "react";

import type { MembershipContextValue } from "./MembershipProvider.types";

export const MembershipContext = createContext<MembershipContextValue | null>(null);
