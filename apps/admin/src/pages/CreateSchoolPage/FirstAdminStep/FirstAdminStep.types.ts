import type { FormikErrors, FormikHandlers } from "formik";

export interface FirstAdminValues {
  adminEmail: string;
  adminName: string;
  yearLabel: string;
  yearStartsOn: string;
  yearEndsOn: string;
}

export interface FirstAdminStepProps {
  values: FirstAdminValues;
  errors: FormikErrors<FirstAdminValues>;
  onChange: FormikHandlers["handleChange"];
}
