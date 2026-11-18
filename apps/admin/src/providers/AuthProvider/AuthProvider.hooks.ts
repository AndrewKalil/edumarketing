import { useContext } from "react";

import { AuthContext } from "./AuthProvider.constants";
import type { AuthContextValue } from "./AuthProvider.types";

export const useSession = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useSession must be used inside AuthProvider");
  return context;
};
