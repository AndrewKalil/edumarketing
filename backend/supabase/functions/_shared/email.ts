import {
  BREVO_API_URL,
  ENV_BREVO_API_KEY,
  ENV_EMAIL_FROM,
  ErrorCode,
  HTTP_SERVER_ERROR,
} from "./constants.ts";
import type { SendEmail, SendEmailOptions } from "./email.types.ts";
import { parseEmailAddress } from "./email.utils.ts";
import { HttpError } from "./errors.ts";

export const sendEmail: SendEmail = async (options: SendEmailOptions) => {
  const apiKey = Deno.env.get(ENV_BREVO_API_KEY);
  const from = Deno.env.get(ENV_EMAIL_FROM);
  if (!apiKey || !from) {
    throw new HttpError(
      HTTP_SERVER_ERROR,
      ErrorCode.EmailNotConfigured,
      "Email is not configured",
    );
  }
  const response = await fetch(BREVO_API_URL, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: parseEmailAddress(from),
      to: [{ email: options.to }],
      subject: options.subject,
      htmlContent: options.html,
      ...(options.replyTo && { replyTo: { email: options.replyTo } }),
    }),
  });
  if (!response.ok) {
    throw new Error(`Brevo responded ${response.status}`);
  }
};
