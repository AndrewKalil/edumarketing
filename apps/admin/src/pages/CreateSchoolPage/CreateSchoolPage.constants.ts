import { object, string } from "yup";

import { PLATFORM_PRIMARY_NEUTRAL } from "~constants";
import { DEFAULT_SCHOOL_PLAN } from "~services";

import { CreateSchoolStep } from "./CreateSchoolPage.types";
import type { CreateSchoolFormValues } from "./CreateSchoolPage.types";

export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const HOSTNAME_PATTERN = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
export const DEFAULT_TIMEZONE = "America/Nassau";

// Schools in this region run August to July.
export const SCHOOL_YEAR_START_MONTH_INDEX = 7;
export const SCHOOL_YEAR_START_DAY = "01";
export const SCHOOL_YEAR_END_MONTH_DAY = "07-31";
export const SCHOOL_YEAR_LABEL_SEPARATOR = "–";
export const SCHOOL_YEAR_SHORT_LENGTH = 2;

export const CREATE_SCHOOL_COPY = {
  title: "Create school",
  steps: ["School details", "Brand", "First admin and year", "Confirm"],
  next: "Next",
  back: "Back",
  create: "Create school",
  creating: "Creating school…",
  failed: "Could not create the school.",
  cancel: "Cancel",
  nameRequired: "Enter the school's name.",
  shortNameRequired: "Enter a short name.",
  slugRequired: "Enter a web address name.",
  slugInvalid: "Use lowercase letters, numbers and single hyphens.",
  slugTaken: "That name is already used by another school.",
  hostnameInvalid: "Enter a domain such as www.example.org.",
  hostnameTaken: "That domain already belongs to a school.",
  timezoneRequired: "Enter the school's time zone.",
  brandProblems: "These colours cannot be used. Pick darker or more distinct colours.",
  wordmarkRequired: "Enter the first line of the school name.",
  emailRequired: "Enter the first admin's email.",
  emailInvalid: "Enter a valid email address.",
  yearLabelRequired: "Enter the school year name.",
  startRequired: "Choose the first day.",
  endRequired: "Choose the last day.",
  endBeforeStart: "The last day must be after the first day.",
  takenBack: "Someone else just used that name or domain. Change it and try again.",
};

export const CREATE_SCHOOL_INITIAL_VALUES: CreateSchoolFormValues = {
  name: "",
  shortName: "",
  slug: "",
  plan: DEFAULT_SCHOOL_PLAN,
  timezone: DEFAULT_TIMEZONE,
  hostname: "",
  brandPrimary: PLATFORM_PRIMARY_NEUTRAL,
  brandAccent: "",
  wordmarkLine1: "",
  wordmarkLine2: "",
  adminEmail: "",
  adminName: "",
  yearLabel: "",
  yearStartsOn: "",
  yearEndsOn: "",
};

export const STEP_SCHEMAS = {
  [CreateSchoolStep.Details]: object({
    name: string().trim().required(CREATE_SCHOOL_COPY.nameRequired),
    shortName: string().trim().required(CREATE_SCHOOL_COPY.shortNameRequired),
    slug: string()
      .required(CREATE_SCHOOL_COPY.slugRequired)
      .matches(SLUG_PATTERN, CREATE_SCHOOL_COPY.slugInvalid),
    timezone: string().trim().required(CREATE_SCHOOL_COPY.timezoneRequired),
    hostname: string()
      .trim()
      .test("hostname", CREATE_SCHOOL_COPY.hostnameInvalid, (value) => !value || HOSTNAME_PATTERN.test(value)),
  }),
  [CreateSchoolStep.Brand]: object({
    wordmarkLine1: string().trim().required(CREATE_SCHOOL_COPY.wordmarkRequired),
  }),
  [CreateSchoolStep.FirstAdmin]: object({
    adminEmail: string()
      .trim()
      .required(CREATE_SCHOOL_COPY.emailRequired)
      .email(CREATE_SCHOOL_COPY.emailInvalid),
    yearLabel: string().trim().required(CREATE_SCHOOL_COPY.yearLabelRequired),
    yearStartsOn: string().required(CREATE_SCHOOL_COPY.startRequired),
    yearEndsOn: string().required(CREATE_SCHOOL_COPY.endRequired),
  }),
  [CreateSchoolStep.Confirm]: object({}),
};

export const FIELDS_BY_STEP: Record<CreateSchoolStep, (keyof CreateSchoolFormValues)[]> = {
  [CreateSchoolStep.Details]: ["name", "shortName", "slug", "plan", "timezone", "hostname"],
  [CreateSchoolStep.Brand]: ["brandPrimary", "brandAccent", "wordmarkLine1", "wordmarkLine2"],
  [CreateSchoolStep.FirstAdmin]: ["adminEmail", "adminName", "yearLabel", "yearStartsOn", "yearEndsOn"],
  [CreateSchoolStep.Confirm]: [],
};
