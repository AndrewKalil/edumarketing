import { string } from "yup";

import { PASSWORD_MIN_LENGTH } from "./auth";

export const EMAIL_FIELD = string()
  .trim()
  .email("Enter a valid email address.")
  .required("Enter your email.");

export const PASSWORD_FIELD = string()
  .min(PASSWORD_MIN_LENGTH, `Use at least ${PASSWORD_MIN_LENGTH} characters.`)
  .required("Enter a password.");

// The database check on portal addresses: they start with http:// or https://.
export const HTTP_URL_PATTERN = /^https?:\/\//;
