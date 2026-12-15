export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export type SendEmail = (options: SendEmailOptions) => Promise<void>;

export interface EmailAddress {
  name?: string;
  email: string;
}
