import type { SchoolDocument } from "~services";

export interface JoinSectionProps {
  requirementsMd: string;
  form: SchoolDocument | null;
}
