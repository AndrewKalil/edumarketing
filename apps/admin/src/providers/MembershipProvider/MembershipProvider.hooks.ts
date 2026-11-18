import { useContext } from "react";

import { MembershipContext } from "./MembershipProvider.constants";
import type { MembershipContextValue } from "./MembershipProvider.types";

export const useMembership = (): MembershipContextValue => {
  const context = useContext(MembershipContext);
  if (!context) throw new Error("useMembership must be used inside MembershipProvider");
  return context;
};
