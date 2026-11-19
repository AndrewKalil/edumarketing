import { useSetTopBarActions } from "~hooks";

import { useStickyOffset } from "./ListPage.hooks";
import type { ListPageProps } from "./ListPage.types";

// Header → filter bar → list → pagination (design §7.2).
// Title lives in the topbar breadcrumb. Primary action → topbar slot.
// Count badge: call useSetTitleBadge directly in the page component if needed.
// Filters and table headers stick below the topbar while scrolling.
export const ListPage = (props: ListPageProps) => {
  const { primaryAction, filters, pagination, children } = props;
  const { rootRef, filtersRef } = useStickyOffset();

  useSetTopBarActions(primaryAction ?? null);

  return (
    <div ref={rootRef} className="list-page flex flex-col gap-6">
      {filters ? (
        <div
          ref={filtersRef}
          className="sticky top-[var(--topbar-height)] z-10 bg-[color:var(--color-tint-2)] pb-1 flex flex-wrap items-center gap-3"
        >
          {filters}
        </div>
      ) : null}
      <div>{children}</div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </div>
  );
};
