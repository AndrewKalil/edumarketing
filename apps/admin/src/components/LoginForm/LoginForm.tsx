import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button, Divider } from "antd";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

import { AuthNotice } from "~components/AuthNotice";
import { AppRoute } from "~constants";

import { LOGIN_FORM_LABELS } from "./LoginForm.constants";
import { useLoginForm } from "./LoginForm.hooks";
import type { LoginFormProps } from "./LoginForm.types";

export const LoginForm = (props: LoginFormProps) => {
  const {
    values,
    errors,
    formError,
    passwordRef,
    isSubmitting,
    isMagicLinkPending,
    onChange,
    handleSubmit,
    onMagicLinkHandler,
  } = useLoginForm(props);
  const { email, password } = values;
  const { email: emailError, password: passwordError } = errors;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
      <FormControlLabel
        label={LOGIN_FORM_LABELS.email}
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
      <FormControlLabel
        label={LOGIN_FORM_LABELS.password}
        name="password"
        layout="vertical"
        isGutterBottom
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          ref={passwordRef}
          value={password}
          error={passwordError}
          onChange={onChange}
        />
      </FormControlLabel>
      <Button type="primary" htmlType="submit" block loading={isSubmitting}>
        {LOGIN_FORM_LABELS.submit}
      </Button>
      <div className="my-3 text-center">
        <Link to={AppRoute.ForgotPassword}>{LOGIN_FORM_LABELS.forgotPassword}</Link>
      </div>
      <Divider />
      <Button
        block
        icon={<Mail size={16} />}
        loading={isMagicLinkPending}
        onClick={onMagicLinkHandler}
      >
        {LOGIN_FORM_LABELS.magicLink}
      </Button>
    </form>
  );
};
