import type { FormikErrors, FormikHandlers } from "formik";

export interface ChooseYearValues {
  label: string;
  startsOn: string;
  endsOn: string;
}

export interface ChooseYearProps {
  values: ChooseYearValues;
  errors: FormikErrors<ChooseYearValues>;
  onChange: FormikHandlers["handleChange"];
}
