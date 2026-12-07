import { object, ref, string } from "yup";

import { PASSWORD_FIELD } from "~constants";

export const PASSWORD_CARD_INITIAL_VALUES = { password: "", confirmPassword: "" };

export const PASSWORD_CARD_SCHEMA = object({
  password: PASSWORD_FIELD,
  confirmPassword: string()
    .oneOf([ref("password")], "Passwords don't match.")
    .required("Confirm your password."),
});

export const PASSWORD_CARD_COPY = {
  title: "Password",
  description: "Changing it signs you out on your other devices.",
  password: "New password",
  confirmPassword: "Confirm password",
  submit: "Change password",
  saved: "Password changed. Your other devices were signed out.",
} as const;
