import type { RolloverPreview } from "~services";

import type { RolloverFormValues } from "../YearRolloverPage.types";

export interface ConfirmProps {
  values: RolloverFormValues;
  currentYearLabel: string | null;
  preview: RolloverPreview | null;
}
