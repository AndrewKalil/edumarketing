import { useContext } from "react";

import { EditLockContext } from "../EditLockProvider.constants";
import type { EditLockContextValue } from "../EditLockProvider.types";

export const useEditLock = (): EditLockContextValue => {
  const context = useContext(EditLockContext);
  if (!context) throw new Error("useEditLock must be used inside EditLockProvider");
  return context;
};
