import { object, ref, string } from "yup";

import { PASSWORD_FIELD } from "~constants";

import type { ResetPasswordValues } from "./ResetPasswordPage.types";

export const RESET_PASSWORD_INITIAL_VALUES: ResetPasswordValues = {
  password: "",
  confirmPassword: "",
};

export const RESET_PASSWORD_SCHEMA = object({
  password: PASSWORD_FIELD,
  confirmPassword: string()
    .oneOf([ref("password")], "Passwords don't match.")
    .required("Confirm your password."),
});

export const RESET_PASSWORD_COPY = {
  title: "Set a new password",
  password: "New password",
  confirmPassword: "Confirm password",
  submit: "Update password",
  requestNewLink: "Request a new reset link",
} as const;
