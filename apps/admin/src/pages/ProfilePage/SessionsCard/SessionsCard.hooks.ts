import { useCallback, useState } from "react";
import { message } from "antd";

import { useSession } from "~providers";

import { SESSIONS_CARD_COPY } from "./SessionsCard.constants";

export const useSessionsCard = () => {
  const { onSignOutEverywhereHandler: signOutEverywhereHandler } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const onSignOutEverywhereHandler = useCallback(async () => {
    setIsSigningOut(true);
    try {
      await signOutEverywhereHandler();
    } catch {
      message.error(SESSIONS_CARD_COPY.failed);
      setIsSigningOut(false);
    }
  }, [signOutEverywhereHandler]);

  return { isSigningOut, onSignOutEverywhereHandler };
};
