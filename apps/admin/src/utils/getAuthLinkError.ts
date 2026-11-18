import { AUTH_LINK_ERROR_PARAM, OTP_EXPIRED_ERROR_CODE } from "~constants";

export const getAuthLinkError = (hash: string): string | null =>
  new URLSearchParams(hash.replace(/^#/, "")).get(AUTH_LINK_ERROR_PARAM);

export const isAuthLinkExpired = (hash: string): boolean =>
  getAuthLinkError(hash) === OTP_EXPIRED_ERROR_CODE;
