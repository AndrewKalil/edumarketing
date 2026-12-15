export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  // The honeypot. A person never fills it; the function answers a filled one with a normal success.
  contactHpField: string;
}

export type ContactFieldErrors = Partial<Record<"name" | "email" | "phone" | "topic" | "message", string>>;

export enum ContactResultStatus {
  Sent = "sent",
  Invalid = "invalid",
  RateLimited = "rateLimited",
  Failed = "failed",
}

export type ContactResult =
  | { status: ContactResultStatus.Sent }
  | { status: ContactResultStatus.Invalid; errors: ContactFieldErrors }
  | { status: ContactResultStatus.RateLimited }
  | { status: ContactResultStatus.Failed };

export interface ContactInvalidBody {
  errors?: ContactFieldErrors;
}
