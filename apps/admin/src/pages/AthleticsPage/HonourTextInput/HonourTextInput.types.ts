import type { HonourField } from "~services";

export interface HonourTextInputProps {
  honourId: string;
  field: HonourField;
  effectiveValue: string;
  // The accessible name; the field shows no visible label.
  label: string;
  placeholder: string;
  className?: string;
}
