import type { SectionKey } from "~services";

export interface SectionCheckboxProps {
  section: SectionKey;
  label: string;
  isChecked: boolean;
  onToggle: (section: SectionKey) => void;
}
