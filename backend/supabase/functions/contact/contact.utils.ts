import { escapeHtml } from "../_shared/email.utils.ts";
import {
  HEADER_CLOUDFLARE_IP,
  HEADER_FORWARDED_FOR,
  UNKNOWN_IP,
} from "./constants.ts";
import type { MessageEmailInput } from "./handler.types.ts";

export const clientIp = (request: Request): string => {
  const cloudflare = request.headers.get(HEADER_CLOUDFLARE_IP);
  if (cloudflare) return cloudflare.trim();
  const forwarded = request.headers.get(HEADER_FORWARDED_FOR)?.split(",")[0]?.trim();
  return forwarded || UNKNOWN_IP;
};

// The raw IP is never stored; only this salted hash.
export const hashIp = async (ip: string, salt: string): Promise<string> => {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${ip}${salt}`),
  );
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export const renderMessageEmail = (input: MessageEmailInput): string => {
  const phoneRow = input.phone
    ? `<p><strong>Phone:</strong> ${escapeHtml(input.phone)}</p>`
    : "";
  return [
    `<p>New message from the ${escapeHtml(input.schoolName)} website.</p>`,
    `<p><strong>Topic:</strong> ${escapeHtml(input.topic)}</p>`,
    `<p><strong>From:</strong> ${escapeHtml(input.name)} (${escapeHtml(input.email)})</p>`,
    phoneRow,
    `<p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
  ].join("");
};
