import type { ChangeEvent } from "react";

import type { SectionKey } from "~services";

export interface SectionsGridProps {
  name: string;
  value: SectionKey[];
  error?: string;
  onChange: (event: ChangeEvent<unknown>) => void;
}
