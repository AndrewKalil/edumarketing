import { object, string } from "yup";

import { EMAIL_FIELD } from "~constants";

export const EMAIL_CARD_SCHEMA = object({
  email: EMAIL_FIELD,
  currentPassword: string().required("Enter your current password."),
});

export const EMAIL_CARD_COPY = {
  title: "Email",
  description: "You sign in with this address.",
  current: "Current email",
  newEmail: "New email",
  currentPassword: "Current password",
  wrongCurrentPassword: "That isn't your current password.",
  submit: "Change email",
  failed: "We couldn't change your email. Try again.",
  sent: (email: string) =>
    `We sent a confirmation link to ${email}. Your email stays the same until you confirm it. If your account needs both addresses confirmed, check your current inbox too.`,
} as const;
