import type { ImageFields } from "~types";

export interface UniformOption extends ImageFields {
  id: string;
  groupId: string;
  caption: string;
  sortOrder: number;
}

export interface UniformGroupRow {
  id: string;
  label: string;
  rulesMd: string | null;
  sortOrder: number;
}

export interface UniformGroup extends UniformGroupRow {
  options: UniformOption[];
}
