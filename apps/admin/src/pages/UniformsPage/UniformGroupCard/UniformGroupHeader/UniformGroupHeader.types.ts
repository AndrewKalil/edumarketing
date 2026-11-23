import type { UniformGroup } from "~services";

import type { UniformOptionIssues } from "../../UniformsPage.types";

export interface UniformGroupHeaderProps {
  group: UniformGroup;
  optionCount: number;
  issues: UniformOptionIssues;
  isOpen: boolean;
  bodyId: string;
  onToggle: () => void;
  onArchive: () => void;
}
