import { isHttpUrl } from "~utils";

import { PORTALS_CARD_COPY } from "./PortalsCard.constants";

// An empty value is allowed: it hides the link.
export const validatePortalAddress = (value: string | null): string | null => {
  if (value === null || isHttpUrl(value)) return null;
  return PORTALS_CARD_COPY.invalidAddress;
};
