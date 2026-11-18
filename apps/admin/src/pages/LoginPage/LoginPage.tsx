import {
  AuthCard,
  AuthNotice,
  LinkExpiredForm,
  LoginForm,
  MagicLinkSent,
} from "~components";
import { AUTH_COPY } from "~services";

import { useLoginPage } from "./LoginPage.hooks";
import { LoginView } from "./LoginPage.types";

export const LoginPage = () => {
  const {
    view,
    sentToEmail,
    isDeactivated,
    onMagicLinkSentHandler,
    onUseDifferentEmailHandler,
  } = useLoginPage();

  return (
    <AuthCard>
      {view === LoginView.LinkSent && (
        <MagicLinkSent
          email={sentToEmail}
          onUseDifferentEmail={onUseDifferentEmailHandler}
        />
      )}
      {view === LoginView.LinkExpired && (
        <LinkExpiredForm onMagicLinkSent={onMagicLinkSentHandler} />
      )}
      {view === LoginView.Form && (
        <>
          {isDeactivated && <AuthNotice tone="danger">{AUTH_COPY.deactivated}</AuthNotice>}
          <LoginForm onMagicLinkSent={onMagicLinkSentHandler} />
        </>
      )}
    </AuthCard>
  );
};
