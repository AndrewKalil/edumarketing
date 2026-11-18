import { RequireCapability } from "../RequireCapability";
import { RequireSection } from "../RequireSection";
import type { RequireScreenProps } from "./RequireScreen.types";

// Applies the requirement a route-table entry declares (a section or a capability, never both);
// entries with none are open to every member.
export const RequireScreen = (props: RequireScreenProps) => {
  const { section, capability, children } = props;

  if (section !== undefined) return <RequireSection section={section}>{children}</RequireSection>;
  if (capability !== undefined) {
    return <RequireCapability capability={capability}>{children}</RequireCapability>;
  }
  return children;
};
