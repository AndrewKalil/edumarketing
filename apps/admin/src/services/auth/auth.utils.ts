import type { AuthError } from "@supabase/supabase-js";

import {
  SUPABASE_CODE_TO_AUTH_ERROR,
  UNKNOWN_ACCOUNT_ERROR_CODES,
} from "./auth.constants";
import { AuthErrorCode } from "./auth.types";

export class AuthServiceError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message?: string) {
    super(message ?? code);
    this.name = "AuthServiceError";
    this.code = code;
  }
}

export const mapAuthErrorCode = (error: AuthError): AuthErrorCode =>
  (error.code ? SUPABASE_CODE_TO_AUTH_ERROR[error.code] : undefined) ??
  AuthErrorCode.Unknown;

export const isUnknownAccountError = (error: AuthError): boolean =>
  error.code !== undefined && UNKNOWN_ACCOUNT_ERROR_CODES.includes(error.code);

export const toAuthServiceError = (error: AuthError): AuthServiceError =>
  new AuthServiceError(mapAuthErrorCode(error), error.message);
