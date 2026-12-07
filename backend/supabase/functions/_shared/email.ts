import {
  ENV_EMAIL_FROM,
  ENV_RESEND_API_KEY,
  ErrorCode,
  HTTP_SERVER_ERROR,
  RESEND_API_URL,
} from "./constants.ts";
import type { SendEmail, SendEmailOptions } from "./email.types.ts";
import { HttpError } from "./errors.ts";

export const sendEmail: SendEmail = async (options: SendEmailOptions) => {
  const apiKey = Deno.env.get(ENV_RESEND_API_KEY);
  const from = Deno.env.get(ENV_EMAIL_FROM);
  if (!apiKey || !from) {
    throw new HttpError(
      HTTP_SERVER_ERROR,
      ErrorCode.EmailNotConfigured,
      "Email is not configured",
    );
  }
  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: options.to,
      subject: options.subject,
      html: options.html,
      reply_to: options.replyTo,
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}`);
  }
};
