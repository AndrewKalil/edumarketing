import type { SchoolDocument, UniformGroup } from "~services";

export interface UniformsSectionProps {
  groups: UniformGroup[];
  guide: SchoolDocument | null;
}
