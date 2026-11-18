import { object } from "yup";

import { EMAIL_FIELD } from "~constants";

export const FORGOT_PASSWORD_SCHEMA = object({ email: EMAIL_FIELD });

export const FORGOT_PASSWORD_COPY = {
  title: "Reset your password",
  description: "Enter your email and we'll send you a reset link.",
  email: "Email",
  submit: "Email me a reset link",
  backToSignIn: "Back to sign in",
} as const;
