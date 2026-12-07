import { resolveBrandTheme } from "@edumarketing/domain";
import { ValidationError } from "yup";
import type { ThemeResult } from "@edumarketing/domain";

import { slugify } from "~utils";
import type { CreateSchoolInput } from "~services";

import {
  CREATE_SCHOOL_COPY,
  SCHOOL_YEAR_END_MONTH_DAY,
  SCHOOL_YEAR_LABEL_SEPARATOR,
  SCHOOL_YEAR_SHORT_LENGTH,
  SCHOOL_YEAR_START_DAY,
  SCHOOL_YEAR_START_MONTH_INDEX,
  STEP_SCHEMAS,
} from "./CreateSchoolPage.constants";
import type {
  CreateSchoolErrors,
  CreateSchoolFormValues,
  SuggestedSchoolYear,
  ValidateCreateSchoolStepOptions,
} from "./CreateSchoolPage.types";

const MONTH_NUMBER_WIDTH = 2;

// Collects one message per field, like the rest of the form code, without touching the form's own validation.
export const validateCreateSchoolStep = (options: ValidateCreateSchoolStepOptions): CreateSchoolErrors => {
  const { step, values } = options;
  const errors: CreateSchoolErrors = {};
  try {
    STEP_SCHEMAS[step].validateSync(values, { abortEarly: false });
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    error.inner.forEach((issue) => {
      const field = issue.path as keyof CreateSchoolFormValues;
      if (!errors[field]) errors[field] = issue.message;
    });
  }
  if (values.yearStartsOn && values.yearEndsOn && values.yearEndsOn <= values.yearStartsOn) {
    errors.yearEndsOn = CREATE_SCHOOL_COPY.endBeforeStart;
  }
  return errors;
};

// August to July, named like "2026–27".
export const suggestSchoolYear = (today: Date): SuggestedSchoolYear => {
  const year = today.getFullYear();
  const startYear = today.getMonth() >= SCHOOL_YEAR_START_MONTH_INDEX ? year : year - 1;
  const month = String(SCHOOL_YEAR_START_MONTH_INDEX + 1).padStart(MONTH_NUMBER_WIDTH, "0");
  return {
    label: `${startYear}${SCHOOL_YEAR_LABEL_SEPARATOR}${String(startYear + 1).slice(-SCHOOL_YEAR_SHORT_LENGTH)}`,
    startsOn: `${startYear}-${month}-${SCHOOL_YEAR_START_DAY}`,
    endsOn: `${startYear + 1}-${SCHOOL_YEAR_END_MONTH_DAY}`,
  };
};

// The same derivation the school's Settings screen uses, so the preview here is what the school gets.
export const resolveBrandColours = (values: Pick<CreateSchoolFormValues, "brandPrimary" | "brandAccent">): ThemeResult =>
  resolveBrandTheme({ primary: values.brandPrimary, accent: values.brandAccent || null, overrides: {} });

// Fills what the admin has not typed: the web address from the name, the first wordmark line from the name.
export const fillDerivedValues = (values: CreateSchoolFormValues, isSlugEdited: boolean): CreateSchoolFormValues => ({
  ...values,
  slug: isSlugEdited ? values.slug : slugify(values.name),
  wordmarkLine1: values.wordmarkLine1 || values.name,
});

const adjustedColour = (theme: ThemeResult, input: "primary" | "accent"): string | undefined =>
  theme.adjustments.find((adjustment) => adjustment.input === input)?.to;

export const toCreateSchoolInput = (values: CreateSchoolFormValues): CreateSchoolInput => {
  const theme = resolveBrandColours(values);
  return {
    slug: values.slug,
    name: values.name.trim(),
    shortName: values.shortName.trim(),
    plan: values.plan,
    timezone: values.timezone.trim(),
    hostname: values.hostname.trim() ? values.hostname.trim().toLowerCase() : null,
    brandPrimary: adjustedColour(theme, "primary") ?? values.brandPrimary,
    brandAccent: values.brandAccent ? (adjustedColour(theme, "accent") ?? values.brandAccent) : null,
    themeTokens: theme.tokens,
    wordmarkLine1: values.wordmarkLine1.trim(),
    wordmarkLine2: values.wordmarkLine2.trim() || null,
    yearLabel: values.yearLabel.trim(),
    yearStartsOn: values.yearStartsOn,
    yearEndsOn: values.yearEndsOn,
  };
};
