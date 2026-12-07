import type { ThemeResult } from "@edumarketing/domain";
import type { FormikErrors, FormikHandlers } from "formik";

export interface BrandValues {
  brandPrimary: string;
  brandAccent: string;
  wordmarkLine1: string;
  wordmarkLine2: string;
}

export interface BrandStepProps {
  values: BrandValues;
  errors: FormikErrors<BrandValues>;
  theme: ThemeResult;
  onChange: FormikHandlers["handleChange"];
  onPickPrimary: (hex: string) => void;
  onPickAccent: (hex: string) => void;
  onRemoveAccent: () => void;
  onPickerClose: () => void;
}
