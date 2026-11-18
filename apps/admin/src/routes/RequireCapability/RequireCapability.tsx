import { usePermissions } from "~hooks";
import { ForbiddenPage } from "~pages";

import type { RequireCapabilityProps } from "./RequireCapability.types";

// Renders Forbidden in place when the person's role lacks the capability.
export const RequireCapability = (props: RequireCapabilityProps) => {
  const { capability, children } = props;
  const { can } = usePermissions();

  return can.perform(capability) ? children : <ForbiddenPage />;
};
