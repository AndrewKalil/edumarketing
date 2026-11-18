import { usePermissions } from "~hooks";
import { ForbiddenPage } from "~pages";

import type { RequireSectionProps } from "./RequireSection.types";

// Renders Forbidden in place (URL kept, no content flash) when the person cannot edit the section.
export const RequireSection = (props: RequireSectionProps) => {
  const { section, children } = props;
  const { can } = usePermissions();

  return can.editSection(section) ? children : <ForbiddenPage />;
};
