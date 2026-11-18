import type { ReactNode } from "react";

import type { Membership, SectionKey } from "~services";

export interface MembershipContextValue {
  membership: Membership;
  // Call when a write is rejected as FORBIDDEN: re-checks access and shows the catalogued message.
  onAuthorizationFailedHandler: (section: SectionKey) => void;
}

export interface MembershipProviderProps {
  membership: Membership;
  children: ReactNode;
}
