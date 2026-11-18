import { AUTH_COPY, AUTH_ERROR_MESSAGES, AuthServiceError } from "~services";

export const getAuthErrorMessage = (error: unknown): string =>
  error instanceof AuthServiceError
    ? AUTH_ERROR_MESSAGES[error.code]
    : AUTH_COPY.unknownError;
