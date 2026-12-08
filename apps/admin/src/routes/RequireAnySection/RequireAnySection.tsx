import { usePermissions } from "~hooks";
import { ForbiddenPage } from "~pages";

import type { RequireAnySectionProps } from "./RequireAnySection.types";

// For a screen that groups sections (Academics holds People): open when the person can edit any of them.
// Each child route still checks its own section.
export const RequireAnySection = (props: RequireAnySectionProps) => {
  const { sections, children } = props;
  const { can } = usePermissions();

  return sections.some((section) => can.editSection(section)) ? children : <ForbiddenPage />;
};
