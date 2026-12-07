import { getSchoolYearLabelFor, toCalendarDate } from "@edumarketing/domain";

import { YEAR_ROLLOVER_COPY } from "./YearRolloverPage.constants";
import type { RolloverFormValues, SuggestedYear, SuggestSchoolYearOptions } from "./YearRolloverPage.types";

const addOneYear = (isoDate: string): string => {
  const [year, ...rest] = isoDate.split("-");
  return [String(Number(year) + 1), ...rest].join("-");
};

// The year after the current one, same dates shifted by one year. With no current year, the year after today's.
export const suggestSchoolYear = (options: SuggestSchoolYearOptions): SuggestedYear => {
  const { currentYear, today } = options;
  const startsOn = addOneYear(currentYear ? currentYear.startsOn : today);
  const endsOn = addOneYear(currentYear ? currentYear.endsOn : today);
  return { label: getSchoolYearLabelFor(toCalendarDate(startsOn)), startsOn, endsOn };
};

interface ValidateYearStepOptions {
  values: RolloverFormValues;
  existingLabels: string[];
}

// Soft check; the database unique (school, label) is the final guard at publish.
export const validateYearStep = (options: ValidateYearStepOptions): Partial<Record<keyof RolloverFormValues, string>> => {
  const { values, existingLabels } = options;
  const errors: Partial<Record<keyof RolloverFormValues, string>> = {};
  if (existingLabels.includes(values.label.trim())) errors.label = YEAR_ROLLOVER_COPY.labelTaken;
  if (values.startsOn && values.endsOn && values.endsOn <= values.startsOn) errors.endsOn = YEAR_ROLLOVER_COPY.endBeforeStart;
  return errors;
};
