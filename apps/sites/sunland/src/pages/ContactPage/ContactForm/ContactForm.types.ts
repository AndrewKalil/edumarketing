import type { ContactFieldErrors } from "~services";

export interface ContactFormProps {
  topics: string[];
  phone: string | null;
}

export enum ContactFormNotice {
  None = "none",
  Failed = "failed",
  RateLimited = "rateLimited",
}

export interface ContactFieldIssue {
  name: keyof ContactFieldErrors;
  message: string;
}
