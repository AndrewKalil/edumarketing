export const CONTACT_COPY = {
  title: "Contact us",
  lede: "Call, email or visit the school office. We reply to messages within two school days.",
  detailsTitle: "Details",
  empty: { title: "Contact details coming soon", text: "Use the form and we'll get back to you." },
  labels: { address: "Address", phone: "Phone", email: "Email", hours: "Office hours", facebook: "Facebook" },
  facebookLink: "Visit our Facebook page",
  mapTitle: "Map showing the school",
  mapLink: "View on Google Maps",
};

export const CONTACT_FORM_COPY = {
  title: "Send a message",
  fields: {
    name: "Your name",
    email: "Email address",
    phone: "Phone (optional)",
    topic: "Topic",
    message: "Message",
  },
  topicPlaceholder: "Choose a topic",
  submit: "Send message",
  sending: "Sending…",
  summary: (count: number): string => `Please fix ${count} ${count === 1 ? "field" : "fields"}`,
  rateLimited: "You've sent several messages in a short time. Please wait a few minutes and try again.",
  failedGeneric: "Your message couldn't be sent. Please try again.",
  failedWithPhone: (phone: string): string => `Your message couldn't be sent. Please try again, or call the office on ${phone}.`,
  honeypot: "Leave this field empty",
  success: {
    title: "Thank you. Your message has been sent.",
    text: "We reply within two school days.",
    another: "Send another message",
  },
};

export const CONTACT_ERROR_NAME = "Enter your name";
export const CONTACT_ERROR_EMAIL = "Enter a valid email address";
export const CONTACT_ERROR_TOPIC = "Choose a topic";
export const CONTACT_ERROR_MESSAGE = "Enter a message";
export const CONTACT_ERROR_NAME_LONG = "Name is too long";
export const CONTACT_ERROR_PHONE_LONG = "Phone number is too long";
export const CONTACT_ERROR_MESSAGE_LONG = "Message must be 5000 characters or fewer";

// Mirrors backend/supabase/functions/contact/constants.ts.
export const CONTACT_NAME_MAX_LENGTH = 200;
export const CONTACT_PHONE_MAX_LENGTH = 50;
export const CONTACT_MESSAGE_MAX_LENGTH = 5000;
