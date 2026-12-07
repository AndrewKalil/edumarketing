import type { FormikHandlers } from "formik";

export interface ThemeOfYearValues {
  themeText: string;
  themeReference: string;
}

export interface ThemeOfYearProps {
  values: ThemeOfYearValues;
  onChange: FormikHandlers["handleChange"];
}
