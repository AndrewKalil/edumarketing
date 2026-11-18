import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button, Spin } from "antd";

import {
  AuthCard,
  AuthNotice,
  LinkExpiredForm,
  MagicLinkSent,
} from "~components";

import { ACCEPT_INVITE_COPY } from "./AcceptInvitePage.constants";
import { useAcceptInvitePage } from "./AcceptInvitePage.hooks";

export const AcceptInvitePage = () => {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    isLinkExpired,
    resentToEmail,
    onChange,
    handleSubmit,
    onMagicLinkSentHandler,
    onUseDifferentEmailHandler,
  } = useAcceptInvitePage();
  const { fullName, password } = values;
  const { fullName: fullNameError, password: passwordError } = errors;

  if (isLoading) return <Spin fullscreen />;

  return (
    <AuthCard>
      {isLinkExpired && resentToEmail && (
        <MagicLinkSent
          email={resentToEmail}
          onUseDifferentEmail={onUseDifferentEmailHandler}
        />
      )}
      {isLinkExpired && !resentToEmail && (
        <LinkExpiredForm onMagicLinkSent={onMagicLinkSentHandler} />
      )}
      {!isLinkExpired && (
        <form onSubmit={handleSubmit} noValidate>
          <p className="mb-4 text-sm text-gray-500">{ACCEPT_INVITE_COPY.description}</p>
          {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
          <FormControlLabel
            label={ACCEPT_INVITE_COPY.fullName}
            name="fullName"
            layout="vertical"
            isGutterBottom
          >
            <Input
              id="fullName"
              name="fullName"
              autoComplete="name"
              value={fullName}
              error={fullNameError}
              onChange={onChange}
            />
          </FormControlLabel>
          <FormControlLabel
            label={ACCEPT_INVITE_COPY.password}
            name="password"
            layout="vertical"
            tooltip={ACCEPT_INVITE_COPY.passwordHint}
            isGutterBottom
          >
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder={ACCEPT_INVITE_COPY.passwordHint}
              value={password}
              error={passwordError}
              onChange={onChange}
            />
          </FormControlLabel>
          <Button type="primary" htmlType="submit" block loading={isSubmitting}>
            {ACCEPT_INVITE_COPY.submit}
          </Button>
        </form>
      )}
    </AuthCard>
  );
};
