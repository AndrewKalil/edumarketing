export enum AuthErrorCode {
  InvalidCredentials = "invalidCredentials",
  RateLimited = "rateLimited",
  LinkExpired = "linkExpired",
  WeakPassword = "weakPassword",
  Unknown = "unknown",
}

export interface Credentials {
  email: string;
  password: string;
}

export interface SetPasswordOptions {
  password: string;
  fullName?: string;
}
