export const PASSWORD_MIN_LENGTH = 10;
export const NEXT_PARAM = "next";
export const REASON_PARAM = "reason";
export const AUTH_LINK_ERROR_PARAM = "error_code";
export const OTP_EXPIRED_ERROR_CODE = "otp_expired";

export enum LoginReason {
  Deactivated = "deactivated",
  Expired = "expired",
}

export const PASSWORD_STRONG_LENGTH = 14;

export enum PasswordStrength {
  Weak = "weak",
  Fair = "fair",
  Strong = "strong",
}

export const PASSWORD_STRENGTH_LABELS: Record<PasswordStrength, string> = {
  [PasswordStrength.Weak]: "Weak",
  [PasswordStrength.Fair]: "Fair",
  [PasswordStrength.Strong]: "Strong",
};
