import { useCallback, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";

import { LoginReason, REASON_PARAM } from "~constants";
import { isAuthLinkExpired } from "~utils";

import { LoginView } from "./LoginPage.types";

export const useLoginPage = () => {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);

  const reason = searchParams.get(REASON_PARAM);
  const isLinkExpired = reason === LoginReason.Expired || isAuthLinkExpired(hash);
  const isDeactivated = reason === LoginReason.Deactivated;

  const resolveView = (): LoginView => {
    if (sentToEmail) return LoginView.LinkSent;
    return isLinkExpired ? LoginView.LinkExpired : LoginView.Form;
  };

  const onMagicLinkSentHandler = useCallback((email: string) => {
    setSentToEmail(email);
  }, []);

  const onUseDifferentEmailHandler = useCallback(() => {
    setSentToEmail(null);
  }, []);

  return {
    view: resolveView(),
    sentToEmail: sentToEmail ?? "",
    isDeactivated,
    onMagicLinkSentHandler,
    onUseDifferentEmailHandler,
  };
};
