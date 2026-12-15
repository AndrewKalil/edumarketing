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

export interface AbuseCountsInput {
  schoolId: string;
  ipHash: string;
  email: string;
  body: string;
}

export interface AbuseCounts {
  ipHour: number;
  ipDay: number;
  emailHour: number;
  schoolHour: number;
  schoolEmailedDay: number;
  isDuplicate: boolean;
}

export interface ContactDeps {
  getSchool: (slug: string) => Promise<ContactSchool | null>;
  abuseCounts: (input: AbuseCountsInput) => Promise<AbuseCounts>;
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
