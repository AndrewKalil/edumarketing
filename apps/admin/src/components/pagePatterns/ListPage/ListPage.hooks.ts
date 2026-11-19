import { useEffect, useRef } from "react";

// Measures the sticky filter zone height and writes it as --list-filters-height on the
// ListPage root element so the .admin-table thead can stack directly beneath the filter row.
export const useStickyOffset = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const filtersEl = filtersRef.current;
    const rootEl = rootRef.current;
    if (!filtersEl || !rootEl) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        rootEl.style.setProperty("--list-filters-height", `${entry.contentRect.height}px`);
      }
    });
    observer.observe(filtersEl);
    rootEl.style.setProperty("--list-filters-height", `${filtersEl.getBoundingClientRect().height}px`);

    return () => observer.disconnect();
  }, []);

  return { rootRef, filtersRef };
};
