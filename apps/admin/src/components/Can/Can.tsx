import { usePermissions } from "~hooks";

import type { CanProps } from "./Can.types";

// Hides actions the role cannot perform: <Can action={Capability.PublishDraft}>…</Can>
export const Can = (props: CanProps) => {
  const { action, section, children, fallback = null } = props;
  const { can } = usePermissions();

  return can.perform(action, section) ? children : fallback;
};
