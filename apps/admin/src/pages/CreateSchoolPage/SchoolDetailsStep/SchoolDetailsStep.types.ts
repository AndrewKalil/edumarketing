import type { FormikErrors, FormikHandlers } from "formik";

import type { SchoolPlan } from "~services";

export interface SchoolDetailsValues {
  name: string;
  shortName: string;
  slug: string;
  plan: SchoolPlan;
  timezone: string;
  hostname: string;
}

export interface SchoolDetailsStepProps {
  values: SchoolDetailsValues;
  errors: FormikErrors<SchoolDetailsValues>;
  onChange: FormikHandlers["handleChange"];
}
