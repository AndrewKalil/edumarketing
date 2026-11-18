import { object } from "yup";

import { EMAIL_FIELD } from "~constants";

export const LINK_EXPIRED_FORM_SCHEMA = object({ email: EMAIL_FIELD });

export const LINK_EXPIRED_FORM_LABELS = {
  email: "Email",
  submit: "Email me a new link",
} as const;
