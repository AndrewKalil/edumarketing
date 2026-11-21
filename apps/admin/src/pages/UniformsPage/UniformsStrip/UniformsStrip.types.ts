import type { SchoolDocument } from "~services";

export interface UniformsStripProps {
  // The current uniform guide document, or null while none is uploaded.
  guideDocument: SchoolDocument | null;
}
