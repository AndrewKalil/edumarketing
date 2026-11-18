import type { Capability, SectionKey } from "@edumarketing/domain";

import type { SchoolRoutePath } from "~constants";

export interface SchoolScreenRoute {
  path: SchoolRoutePath;
  title: string;
  // Needs the person to be able to edit this section.
  section?: SectionKey;
  // Needs the person's role to allow this capability.
  capability?: Capability;
}
