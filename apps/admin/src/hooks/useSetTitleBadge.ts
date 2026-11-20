import { useEffect } from "react";
import { usePageTitle } from "@kalortech/shared-components";
import type { ReactNode } from "react";

// Render a badge node next to the breadcrumb's current label (via PageTitleProvider.titleAdornment).
// Use for status badges (EventStatusBadge) and counts.
export const useSetTitleBadge = (badge: ReactNode) => {
  const { setTitleAdornment } = usePageTitle();

  useEffect(() => {
    setTitleAdornment(badge);
    return () => setTitleAdornment(null);
  }, [setTitleAdornment, badge]);
};
