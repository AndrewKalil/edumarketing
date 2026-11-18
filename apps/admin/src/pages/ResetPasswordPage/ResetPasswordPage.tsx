import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button, Spin } from "antd";
import { Link } from "react-router-dom";

import { AuthCard, AuthNotice } from "~components";
import { AppRoute } from "~constants";
import { AUTH_COPY } from "~services";

import { RESET_PASSWORD_COPY } from "./ResetPasswordPage.constants";
import { useResetPasswordPage } from "./ResetPasswordPage.hooks";

export const ResetPasswordPage = () => {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    isLinkExpired,
    strengthLabel,
    onChange,
    handleSubmit,
  } = useResetPasswordPage();
  const { password, confirmPassword } = values;
  const { password: passwordError, confirmPassword: confirmPasswordError } = errors;

  if (isLoading) return <Spin fullscreen />;

  return (
    <AuthCard>
      {isLinkExpired && (
        <>
          <AuthNotice tone="warning">{AUTH_COPY.linkExpired}</AuthNotice>
          <Link to={AppRoute.ForgotPassword}>{RESET_PASSWORD_COPY.requestNewLink}</Link>
        </>
      )}
      {!isLinkExpired && (
        <form onSubmit={handleSubmit} noValidate>
          <h2 className="mb-4 text-xl font-semibold">{RESET_PASSWORD_COPY.title}</h2>
          {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
          <FormControlLabel
            label={RESET_PASSWORD_COPY.password}
            name="password"
            layout="vertical"
            isGutterBottom
          >
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              error={passwordError}
              onChange={onChange}
            />
            <p className="mt-1 text-sm text-gray-500" aria-live="polite">
              Strength: {strengthLabel}
            </p>
          </FormControlLabel>
          <FormControlLabel
            label={RESET_PASSWORD_COPY.confirmPassword}
            name="confirmPassword"
            layout="vertical"
            isGutterBottom
          >
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              error={confirmPasswordError}
              onChange={onChange}
            />
          </FormControlLabel>
          <Button type="primary" htmlType="submit" block loading={isSubmitting}>
            {RESET_PASSWORD_COPY.submit}
          </Button>
        </form>
      )}
    </AuthCard>
  );
};
