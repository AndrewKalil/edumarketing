import { Capability } from "@edumarketing/domain";

import { GuideAudienceKind, HelpTopic } from "../HelpPage.types";
import type { GuideAudience, HelpGuide } from "../HelpPage.types";

const topic = HelpTopic.ManageSchool;
const withCapability = (capability: Capability): GuideAudience => ({ kind: GuideAudienceKind.Capability, capability });

export const MANAGE_SCHOOL_GUIDES: HelpGuide[] = [
  {
    id: "messages",
    topic,
    audience: withCapability(Capability.SeeMessages),
    title: "Answer website messages",
    summary: "Read and reply to the website contact form.",
    keywords: ["inbox", "contact", "email", "reply"],
    steps: [
      { text: "Open Messages." },
      { text: "Open one and press “Reply by email”.", image: { src: "/help/messages-2.webp", alt: "An open message with Reply by email and Mark as handled" } },
      { text: "Press “Mark as handled”." },
    ],
    tips: ["Old messages are deleted automatically."],
  },
  {
    id: "invite-user",
    topic,
    audience: withCapability(Capability.ManageUsers),
    title: "Invite someone",
    summary: "Give a colleague access to the admin.",
    keywords: ["user", "invitation", "account", "role"],
    steps: [
      { text: "Open Users and press “Invite someone”." },
      { text: "Enter the email and choose a role and sections.", image: { src: "/help/invite-user-2.webp", alt: "The Invite someone window with email and role" } },
      { text: "Press “Send invitation”." },
    ],
    tips: ["The invitation lasts 24 hours. Use “Resend invitation” to send a new one."],
    related: ["change-access"],
  },
  {
    id: "change-access",
    topic,
    audience: withCapability(Capability.ManageUsers),
    title: "Change or turn off access",
    summary: "Change what a person can do, or stop them signing in.",
    keywords: ["role", "sections", "disable", "remove user"],
    steps: [
      { text: "Open Users and then the person." },
      { text: "Change role or sections, or press “Turn off account”.", image: { src: "/help/change-access-2.webp", alt: "A person open with their role and Turn off account" } },
    ],
    tips: ["A school needs at least one admin."],
    related: ["invite-user"],
  },
  {
    id: "school-details",
    topic,
    audience: withCapability(Capability.ManageSettings),
    title: "Update contact, business office, athletics and portal details",
    summary: "Details shown across the website.",
    keywords: ["settings", "phone", "address", "bank", "business office", "portal"],
    steps: [
      { text: "Open Settings." },
      { text: "Choose Contact details, Business office, Athletics or Portals.", image: { src: "/help/school-details-2.webp", alt: "Contact details in Settings with the other settings listed at the side" } },
      { text: "Fill the fields, then publish from “Review changes”." },
    ],
    tips: ["Business office and bank details are public once published."],
    related: ["publish"],
  },
  {
    id: "branding",
    topic,
    audience: withCapability(Capability.ManageSettings),
    title: "Change colours, logo and theme of the year",
    summary: "The look of the website and this admin.",
    keywords: ["brand", "colors", "logo", "theme"],
    steps: [
      { text: "Open Settings, then Branding for colours and logo.", image: { src: "/help/branding-1.webp", alt: "Branding with the logo and brand colours" } },
      { text: "Open School year for the theme of the year." },
      { text: "Publish from “Review changes”." },
    ],
    tips: ["Colours that are hard to read cannot be saved."],
  },
  {
    id: "new-school-year",
    topic,
    audience: withCapability(Capability.PublishDraft),
    title: "Start a new school year",
    summary: "Move the school to the next year.",
    keywords: ["rollover", "year", "september"],
    steps: [
      { text: "Open Settings, School year, then “Start a new school year”.", image: { src: "/help/new-school-year-1.webp", alt: "School year settings with the Start a new school year button" } },
      { text: "Follow the steps and press “Create draft”." },
      { text: "Review and publish." },
    ],
    tips: ["Nothing goes live until you publish."],
    related: ["publish"],
  },
];
