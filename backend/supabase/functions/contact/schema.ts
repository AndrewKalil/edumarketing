import { object, string, ValidationError } from "npm:yup";
import type { InferType } from "npm:yup";

import { ErrorCode, HTTP_UNPROCESSABLE } from "../_shared/constants.ts";
import { HttpError } from "../_shared/errors.ts";
import { emailField } from "../_shared/schema.ts";
import {
  FIELD_ERROR_EMAIL,
  FIELD_ERROR_MESSAGE,
  FIELD_ERROR_MESSAGE_LONG,
  FIELD_ERROR_NAME,
  FIELD_ERROR_NAME_LONG,
  FIELD_ERROR_PHONE_LONG,
  FIELD_ERROR_TOPIC,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  PHONE_MAX_LENGTH,
} from "./constants.ts";
import type { ContactFieldErrors } from "./handler.types.ts";

export const contactSchema = object({
  schoolSlug: string().trim().required(),
  name: string().trim().required(FIELD_ERROR_NAME).max(NAME_MAX_LENGTH, FIELD_ERROR_NAME_LONG),
  email: emailField().required(FIELD_ERROR_EMAIL).email(FIELD_ERROR_EMAIL),
  phone: string().trim().max(PHONE_MAX_LENGTH, FIELD_ERROR_PHONE_LONG).optional(),
  topic: string().trim().required(FIELD_ERROR_TOPIC),
  message: string()
    .trim()
    .required(FIELD_ERROR_MESSAGE)
    .max(MESSAGE_MAX_LENGTH, FIELD_ERROR_MESSAGE_LONG),
});

export type ContactRequest = InferType<typeof contactSchema>;

export const fieldErrorsFrom = (error: ValidationError): ContactFieldErrors => {
  const errors: ContactFieldErrors = {};
  for (const inner of error.inner) {
    if (inner.path && !(inner.path in errors)) {
      errors[inner.path as keyof ContactFieldErrors] = inner.message;
    }
  }
  return errors;
};

// Unlike the shared validate(): keeps every field's message so the form can show them all.
export const parseContact = async (body: unknown): Promise<ContactRequest> => {
  try {
    return await contactSchema.validate(body, { abortEarly: false, stripUnknown: true });
  } catch (error) {
    if (error instanceof ValidationError) {
      throw new ContactInvalidError(fieldErrorsFrom(error));
    }
    throw error;
  }
};

export class ContactInvalidError extends HttpError {
  constructor(readonly errors: ContactFieldErrors) {
    super(HTTP_UNPROCESSABLE, ErrorCode.Invalid, "Invalid contact request");
  }
}
