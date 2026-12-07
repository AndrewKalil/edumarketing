import { array, mixed, string, ValidationError } from "npm:yup";
import type { Schema } from "npm:yup";

import {
  ErrorCode,
  HTTP_UNPROCESSABLE,
  MemberRole,
  SECTION_KEYS,
  UUID_PATTERN,
} from "./constants.ts";
import { HttpError } from "./errors.ts";

export const emailField = () =>
  string().trim().lowercase().email("Enter a valid email address").required();

// Matches what Postgres accepts; yup's .uuid() also demands an RFC version digit.
export const uuidField = () =>
  string().matches(UUID_PATTERN, "${path} must be a valid UUID").required();

export const roleField = () =>
  mixed<MemberRole>().oneOf(Object.values(MemberRole)).required();

export const sectionsField = () =>
  array()
    .of(string().oneOf([...SECTION_KEYS]).required())
    .default([]);

export const validate = async <T>(schema: Schema<T>, body: unknown): Promise<T> => {
  try {
    return await schema.validate(body, { abortEarly: true, stripUnknown: true });
  } catch (error) {
    if (error instanceof ValidationError) {
      throw new HttpError(HTTP_UNPROCESSABLE, ErrorCode.Invalid, error.message);
    }
    throw error;
  }
};
