import type { EmailAddress } from "./email.types.ts";

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => HTML_ESCAPES[character]);

const NAMED_ADDRESS_PATTERN = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/;

// Accepts "Name <a@b.c>" or a bare "a@b.c" (the EMAIL_FROM format).
export const parseEmailAddress = (value: string): EmailAddress => {
  const match = NAMED_ADDRESS_PATTERN.exec(value);
  if (!match) return { email: value.trim() };
  const name = match[1].trim();
  return name ? { name, email: match[2].trim() } : { email: match[2].trim() };
};
