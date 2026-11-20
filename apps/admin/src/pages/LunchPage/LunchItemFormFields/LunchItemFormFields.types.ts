import type { FormikErrors, FormikHandlers } from "formik";

import type { ImageInputChangeEvent } from "~components";

import type { LunchDayOption, LunchItemFormValues } from "../LunchPage.types";

export interface LunchItemFormFieldsProps {
  values: LunchItemFormValues;
  errors: FormikErrors<LunchItemFormValues>;
  // The days of the shown week, for "Day".
  dayOptions: LunchDayOption[];
  onChange: FormikHandlers["handleChange"];
  onImageChange: (event: ImageInputChangeEvent) => void;
}
