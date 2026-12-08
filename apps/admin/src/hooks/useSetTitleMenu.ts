import { useContext, useEffect } from "react";

import { TopBarActionsWriteContext } from "~providers";
import type { TitleMenuHandler } from "~providers";

// On phones the breadcrumb's current label becomes a button that calls this handler (a page's own
// section menu). Clears on unmount so another page's label is never clickable by mistake.
export const useSetTitleMenu = (handler: TitleMenuHandler | null) => {
  const ctx = useContext(TopBarActionsWriteContext);
  if (!ctx) throw new Error("useSetTitleMenu must be used inside TopBarActionsProvider");
  const { setTitleMenuHandler } = ctx;

  useEffect(() => {
    setTitleMenuHandler(handler);
    return () => setTitleMenuHandler(null);
  }, [setTitleMenuHandler, handler]);
};
