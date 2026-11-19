import { useContext } from "react";

import { TopBarActionsContext } from "~providers";

// Read the topbar actions slot — used by the TopBar to render whatever the active page pushed.
export const useTopBarActions = () => {
  const ctx = useContext(TopBarActionsContext);
  if (!ctx) throw new Error("useTopBarActions must be used inside TopBarActionsProvider");
  return ctx;
};
