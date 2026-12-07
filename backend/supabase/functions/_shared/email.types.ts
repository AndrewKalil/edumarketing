export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export type SendEmail = (options: SendEmailOptions) => Promise<void>;
