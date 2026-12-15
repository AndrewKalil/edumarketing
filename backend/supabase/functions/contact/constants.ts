// Abuse limits (the free email plan allows 300 a day across every school, so one visitor must not use it up).
export const IP_LIMIT_PER_HOUR = 5;
export const IP_LIMIT_PER_DAY = 10;
export const SENDER_EMAIL_LIMIT_PER_HOUR = 3;
export const SCHOOL_LIMIT_PER_HOUR = 30;
// Past this many emails in a day a school still stores messages (staff read them in Messages) but stops emailing them.
export const SCHOOL_EMAILS_PER_DAY = 40;
export const MESSAGE_MAX_LENGTH = 5000;
export const NAME_MAX_LENGTH = 200;
export const PHONE_MAX_LENGTH = 50;
// The hidden spam-trap field. Named so browser autofill never recognises it (it was "company", which autofill filled).
export const HONEYPOT_FIELD = "contactHpField";

export const ENV_CONTACT_TO = "CONTACT_TO";
export const ENV_CONTACT_IP_SALT = "CONTACT_IP_SALT";

export const HEADER_CLOUDFLARE_IP = "cf-connecting-ip";
export const HEADER_FORWARDED_FOR = "x-forwarded-for";
export const UNKNOWN_IP = "unknown";

export const HTTP_TOO_MANY_REQUESTS = 429;

export const CONTACT_SUBJECT_PREFIX = "Website message";

export enum ContactErrorCode {
  RateLimited = "RATE_LIMITED",
  StoreFailed = "STORE_FAILED",
}

export const FIELD_ERROR_NAME = "Enter your name";
export const FIELD_ERROR_NAME_LONG = "Name is too long";
export const FIELD_ERROR_EMAIL = "Enter a valid email address";
export const FIELD_ERROR_PHONE_LONG = "Phone number is too long";
export const FIELD_ERROR_TOPIC = "Choose a topic";
export const FIELD_ERROR_MESSAGE = "Enter a message";
export const FIELD_ERROR_MESSAGE_LONG = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer`;
