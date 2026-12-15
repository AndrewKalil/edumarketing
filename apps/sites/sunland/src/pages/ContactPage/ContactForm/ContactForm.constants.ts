import { object, string } from "yup";

import {
  CONTACT_ERROR_EMAIL,
  CONTACT_ERROR_MESSAGE,
  CONTACT_ERROR_MESSAGE_LONG,
  CONTACT_ERROR_NAME,
  CONTACT_ERROR_NAME_LONG,
  CONTACT_ERROR_PHONE_LONG,
  CONTACT_ERROR_TOPIC,
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_NAME_MAX_LENGTH,
  CONTACT_PHONE_MAX_LENGTH,
} from "~constants/copy/contact";
import type { ContactMessage } from "~services";

export const CONTACT_FIELD_ID_PREFIX = "contact-";

export const CONTACT_INITIAL_VALUES: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  message: "",
  contactHpField: "",
};

// The same rules as the contact function, so the visitor sees the same messages from either side.
export const CONTACT_SCHEMA = object({
  name: string().trim().required(CONTACT_ERROR_NAME).max(CONTACT_NAME_MAX_LENGTH, CONTACT_ERROR_NAME_LONG),
  email: string().trim().required(CONTACT_ERROR_EMAIL).email(CONTACT_ERROR_EMAIL),
  phone: string().trim().max(CONTACT_PHONE_MAX_LENGTH, CONTACT_ERROR_PHONE_LONG),
  topic: string().trim().required(CONTACT_ERROR_TOPIC),
  message: string().trim().required(CONTACT_ERROR_MESSAGE).max(CONTACT_MESSAGE_MAX_LENGTH, CONTACT_ERROR_MESSAGE_LONG),
});
export const CONTACT_MESSAGE_ROWS = 6;
