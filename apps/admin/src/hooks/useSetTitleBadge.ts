import { useEffect, useRef } from "react";
import { usePageTitle } from "@kalortech/shared-components";
import type { ReactNode } from "react";

// Render a badge node next to the breadcrumb's current label (via PageTitleProvider.titleAdornment).
// Use for status badges (EventStatusBadge) and counts.
// Uses a ref to avoid infinite re-renders from inline JSX callers.
export const useSetTitleBadge = (badge: ReactNode) => {
  const { setTitleAdornment } = usePageTitle();
  const badgeRef = useRef(badge);
  badgeRef.current = badge;

  useEffect(() => {
    setTitleAdornment(badgeRef.current);
    return () => setTitleAdornment(null);
     
  }, [setTitleAdornment]);
};
