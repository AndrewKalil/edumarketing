import { object, string } from "yup";

import { PASSWORD_FIELD, PASSWORD_MIN_LENGTH } from "~constants";

import type { AcceptInviteValues } from "./AcceptInvitePage.types";

export const ACCEPT_INVITE_INITIAL_VALUES: AcceptInviteValues = {
  fullName: "",
  password: "",
};

export const ACCEPT_INVITE_SCHEMA = object({
  fullName: string().trim().required("Enter your name."),
  password: PASSWORD_FIELD,
});

export const ACCEPT_INVITE_COPY = {
  fullName: "Your name",
  password: "Password",
  passwordHint: `At least ${PASSWORD_MIN_LENGTH} characters.`,
  submit: "Finish and sign in",
  description: "Set a password to finish setting up your account.",
} as const;
