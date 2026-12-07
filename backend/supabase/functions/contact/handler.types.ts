import type { SendEmail } from "../_shared/email.types.ts";

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
}

export interface ContactSchool {
  id: string;
  name: string;
  email: string | null;
  contactTopics: string[];
}

export interface StoreMessageInput {
  schoolId: string;
  name: string;
  email: string;
  phone: string | undefined;
  topic: string;
  body: string;
  ipHash: string;
}

export interface ContactDeps {
  getSchool: (slug: string) => Promise<ContactSchool | null>;
  recentCount: (schoolId: string, ipHash: string) => Promise<number>;
  storeMessage: (input: StoreMessageInput) => Promise<{ id: string }>;
  markEmailed: (messageId: string) => Promise<void>;
  sendEmail: SendEmail;
  salt: string;
  fallbackTo: string;
}

export interface MessageEmailInput {
  schoolName: string;
  name: string;
  email: string;
  phone: string | undefined;
  topic: string;
  message: string;
}
