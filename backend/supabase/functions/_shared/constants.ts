export const INVITE_VALID_HOURS = 24;
export const MILLISECONDS_PER_HOUR = 3_600_000;

export const ENV_ALLOWED_ORIGINS = "ALLOWED_ORIGINS";
export const ENV_APP_URL = "APP_URL";
export const ENV_BREVO_API_KEY = "BREVO_API_KEY";
export const ENV_EMAIL_FROM = "EMAIL_FROM";
export const ENV_SUPABASE_URL = "SUPABASE_URL";
export const ENV_SUPABASE_ANON_KEY = "SUPABASE_ANON_KEY";
export const ENV_SUPABASE_SERVICE_ROLE_KEY = "SUPABASE_SERVICE_ROLE_KEY";

export const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
export const ACCEPT_INVITE_PATH = "/accept";

export const HTTP_OK = 200;
export const HTTP_NO_CONTENT = 204;
export const HTTP_BAD_REQUEST = 400;
export const HTTP_UNAUTHORIZED = 401;
export const HTTP_FORBIDDEN = 403;
export const HTTP_NOT_FOUND = 404;
export const HTTP_METHOD_NOT_ALLOWED = 405;
export const HTTP_CONFLICT = 409;
export const HTTP_UNPROCESSABLE = 422;
export const HTTP_SERVER_ERROR = 500;
export const HTTP_SERVICE_UNAVAILABLE = 503;

export const POSTGRES_UNIQUE_VIOLATION = "23505";
export const POSTGRES_CHECK_VIOLATION = "23514";

export enum ErrorCode {
  MethodNotAllowed = "METHOD_NOT_ALLOWED",
  InvalidJson = "INVALID_JSON",
  Unauthorized = "UNAUTHORIZED",
  Forbidden = "FORBIDDEN",
  NotFound = "NOT_FOUND",
  Invalid = "INVALID",
  AlreadyInvited = "ALREADY_INVITED",
  AlreadyMember = "ALREADY_MEMBER",
  NoPendingInvite = "NO_PENDING_INVITE",
  LastAdmin = "LAST_ADMIN",
  EmailNotConfigured = "EMAIL_NOT_CONFIGURED",
  Internal = "INTERNAL",
}

export const MESSAGE_ALREADY_INVITED = "Already invited. Resend instead.";
export const MESSAGE_LAST_ADMIN = "Every school needs at least one admin";

export enum MemberRole {
  SchoolAdmin = "school_admin",
  Editor = "editor",
  SectionEditor = "section_editor",
}

export const SECTION_KEYS = [
  "announcements",
  "events",
  "terms",
  "lunch",
  "documents",
  "people",
  "athletics",
  "uniforms",
  "admissions",
  "academics",
  "about",
  "pages",
] as const;

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const ENV_CF_DEPLOY_HOOK_URL = "CF_DEPLOY_HOOK_URL";
export const BEARER_PREFIX = "Bearer ";
