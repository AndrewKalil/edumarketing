import {
  PASSWORD_MIN_LENGTH,
  PASSWORD_STRONG_LENGTH,
  PasswordStrength,
} from "~constants";

export const getPasswordStrength = (password: string): PasswordStrength => {
  if (password.length < PASSWORD_MIN_LENGTH) return PasswordStrength.Weak;
  const variety = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) =>
    pattern.test(password),
  ).length;
  return password.length >= PASSWORD_STRONG_LENGTH && variety >= 3
    ? PasswordStrength.Strong
    : PasswordStrength.Fair;
};
