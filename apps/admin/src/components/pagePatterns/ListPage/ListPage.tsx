import { useSetTopBarActions } from "~hooks";

import type { ListPageProps } from "./ListPage.types";

// Header → filter bar → list → pagination (design §7.2).
// Title lives in the topbar breadcrumb. Primary action → topbar slot.
// Count badge: call useSetTitleBadge directly in the page component if needed.
export const ListPage = (props: ListPageProps) => {
  const { primaryAction, filters, pagination, children } = props;

  useSetTopBarActions(primaryAction ?? null);

  return (
    <div className="flex flex-col gap-6">
      {filters ? <div className="flex flex-wrap items-center gap-3">{filters}</div> : null}
      <div>{children}</div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </div>
  );
};
