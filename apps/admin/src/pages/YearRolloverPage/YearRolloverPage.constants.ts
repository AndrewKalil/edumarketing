import { object, string } from "yup";

import { RolloverStep } from "./YearRolloverPage.types";
import type { RolloverFormValues } from "./YearRolloverPage.types";

export const YEAR_ROLLOVER_COPY = {
  title: "Start a new school year",
  loading: "Loading school years",
  steps: ["Choose the year", "Review what changes", "Theme of the year", "Confirm"],
  next: "Next",
  back: "Back",
  confirm: "Create draft",
  creating: "Creating draft…",
  failed: "Could not start the new school year.",
  labelRequired: "Enter the school year name.",
  labelTaken: "A school year with that name already exists.",
  startRequired: "Choose the first day.",
  endRequired: "Choose the last day.",
  endBeforeStart: "The last day must be after the first day.",
};

export const ROLLOVER_FIELD_ERRORS_BY_STEP: Record<RolloverStep, (keyof RolloverFormValues)[]> = {
  [RolloverStep.ChooseYear]: ["label", "startsOn", "endsOn"],
  [RolloverStep.Review]: [],
  [RolloverStep.Theme]: [],
  [RolloverStep.Confirm]: [],
};

export const ROLLOVER_FORM_SCHEMA = object({
  label: string().trim().required(YEAR_ROLLOVER_COPY.labelRequired),
  startsOn: string().required(YEAR_ROLLOVER_COPY.startRequired),
  endsOn: string().required(YEAR_ROLLOVER_COPY.endRequired),
});

export const ROLLOVER_INITIAL_VALUES: RolloverFormValues = {
  label: "",
  startsOn: "",
  endsOn: "",
  archiveStudents: true,
  archiveBookLists: true,
  copyTerms: true,
  makeCurrent: true,
  themeText: "",
  themeReference: "",
};
