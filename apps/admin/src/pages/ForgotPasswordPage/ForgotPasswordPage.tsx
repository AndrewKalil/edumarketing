import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button } from "antd";
import { Link } from "react-router-dom";

import { AuthCard, AuthNotice } from "~components";
import { AppRoute } from "~constants";
import { AUTH_COPY } from "~services";

import { FORGOT_PASSWORD_COPY } from "./ForgotPasswordPage.constants";
import { useForgotPasswordPage } from "./ForgotPasswordPage.hooks";

export const ForgotPasswordPage = () => {
  const { values, errors, sentToEmail, formError, isSubmitting, onChange, handleSubmit } =
    useForgotPasswordPage();
  const { email } = values;
  const { email: emailError } = errors;

  return (
    <AuthCard>
      <h2 className="mb-1 text-xl font-semibold">{FORGOT_PASSWORD_COPY.title}</h2>
      {sentToEmail ? (
        <p role="status">{AUTH_COPY.resetSent(sentToEmail)}</p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <p className="mb-4 text-sm text-gray-500">{FORGOT_PASSWORD_COPY.description}</p>
          {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
          <FormControlLabel
            label={FORGOT_PASSWORD_COPY.email}
            name="email"
            layout="vertical"
            isGutterBottom
          >
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              error={emailError}
              onChange={onChange}
            />
          </FormControlLabel>
          <Button type="primary" htmlType="submit" block loading={isSubmitting}>
            {FORGOT_PASSWORD_COPY.submit}
          </Button>
        </form>
      )}
      <div className="mt-4 text-center">
        <Link to={AppRoute.Login}>{FORGOT_PASSWORD_COPY.backToSignIn}</Link>
      </div>
    </AuthCard>
  );
};
