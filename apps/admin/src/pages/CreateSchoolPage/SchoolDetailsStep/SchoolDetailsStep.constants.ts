import { SCHOOL_PLAN_LABELS, SCHOOL_PLANS_IN_ORDER } from "~services";

export const SCHOOL_DETAILS_COPY = {
  title: "School details",
  description: "Who the school is and where its website lives.",
  name: "School name",
  shortName: "Short name",
  shortNameHelp: "Shown in the sidebar and the browser tab.",
  slug: "Web address name",
  slugHelp: "Lowercase letters, numbers and hyphens. It names the school in the admin and cannot be changed easily later.",
  plan: "Plan",
  timezone: "Time zone",
  timezoneHelp: "An IANA name such as America/Nassau. Dates and times use it.",
  hostname: "Domain (optional)",
  hostnameHelp: "The address the public site answers on. It can be added later.",
};

export const PLAN_OPTIONS = SCHOOL_PLANS_IN_ORDER.map((plan) => ({ value: plan, label: SCHOOL_PLAN_LABELS[plan] }));
