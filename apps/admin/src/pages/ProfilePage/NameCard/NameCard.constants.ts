import { object, string } from "yup";

export const NAME_MAX_LENGTH = 100;

export const NAME_CARD_SCHEMA = object({
  name: string().trim().required("Enter your name.").max(NAME_MAX_LENGTH, `Use at most ${NAME_MAX_LENGTH} characters.`),
});

export const NAME_CARD_COPY = {
  title: "Name",
  description: "Shown to your colleagues in Users and Activity.",
  label: "Full name",
  submit: "Update name",
  saved: "Name updated.",
  failed: "We couldn't update your name. Try again.",
} as const;
