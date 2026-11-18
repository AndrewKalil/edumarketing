import { AuthErrorCode } from "./auth.types";

export const SUPABASE_CODE_TO_AUTH_ERROR: Record<string, AuthErrorCode> = {
  invalid_credentials: AuthErrorCode.InvalidCredentials,
  over_request_rate_limit: AuthErrorCode.RateLimited,
  over_email_send_rate_limit: AuthErrorCode.RateLimited,
  otp_expired: AuthErrorCode.LinkExpired,
  weak_password: AuthErrorCode.WeakPassword,
};

// Supabase answers these for an email with no account. They are swallowed so
// unknown and known emails get the same neutral response (no enumeration).
export const UNKNOWN_ACCOUNT_ERROR_CODES = [
  "otp_disabled",
  "signup_disabled",
  "user_not_found",
];

export const AUTH_COPY = {
  signInTitle: "Staff sign in",
  wrongCredentials:
    "That email and password don't match. Try again or use a sign-in link.",
  rateLimited:
    "Too many attempts. Wait a few minutes, or use a sign-in link.",
  linkExpired: "This sign-in link has expired. Request a new one.",
  deactivated:
    "Your account has been turned off. Contact your school admin.",
  unknownError: "Something went wrong. Try again.",
  weakPassword: "That password is too weak. Choose a longer, less common one.",
  checkEmailTitle: "Check your email",
  linkExpiry: "It expires in 1 hour.",
  useDifferentEmail: "Use a different email",
  passwordUpdated: "Password updated. You're signed in.",
  noAccessTitle: "You don't have access yet",
  signOut: "Sign out",
  resetSent: (email: string) =>
    `If an account exists for ${email}, we've sent a reset link.`,
  noAccessBody: (email: string) =>
    `Your account (${email}) isn't linked to a school. Ask your school admin to invite you.`,
} as const;

export const AUTH_ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  [AuthErrorCode.InvalidCredentials]: AUTH_COPY.wrongCredentials,
  [AuthErrorCode.RateLimited]: AUTH_COPY.rateLimited,
  [AuthErrorCode.LinkExpired]: AUTH_COPY.linkExpired,
  [AuthErrorCode.WeakPassword]: AUTH_COPY.weakPassword,
  [AuthErrorCode.Unknown]: AUTH_COPY.unknownError,
};
