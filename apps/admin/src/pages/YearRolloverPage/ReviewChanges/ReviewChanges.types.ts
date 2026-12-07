import type { FormikHandlers } from "formik";

import type { RolloverPreview } from "~services";

export interface ReviewChangesValues {
  archiveStudents: boolean;
  archiveBookLists: boolean;
  copyTerms: boolean;
  makeCurrent: boolean;
}

export interface ReviewChangesProps {
  values: ReviewChangesValues;
  currentYearLabel: string | null;
  preview: RolloverPreview | null;
  isLoading: boolean;
  onChange: FormikHandlers["handleChange"];
}
