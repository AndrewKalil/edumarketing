import { object, string } from "yup";

import { EMAIL_FIELD } from "~constants";

import type { LoginFormValues } from "./LoginForm.types";

export const LOGIN_FORM_INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
};

export const LOGIN_FORM_SCHEMA = object({
  email: EMAIL_FIELD,
  password: string().required("Enter your password."),
});

export const LOGIN_FORM_LABELS = {
  email: "Email",
  password: "Password",
  submit: "Sign in",
  forgotPassword: "Forgot password?",
  magicLink: "Email me a sign-in link",
} as const;
