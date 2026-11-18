import { useContext } from "react";

import { DraftContext } from "../DraftProvider.constants";
import type { DraftContextValue } from "../DraftProvider.types";

export const useDraftStatus = (): DraftContextValue => {
  const context = useContext(DraftContext);
  if (!context) throw new Error("useDraftStatus must be used inside DraftProvider");
  return context;
};
