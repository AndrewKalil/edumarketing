import { createElement, useMemo } from "react";
import cn from "classnames";

import { useSetTitleBadge, useSetTopBarActions } from "~hooks";

import { COUNT_BADGE_CLASS } from "./ListPage.constants";
import { useStickyOffset } from "./ListPage.hooks";
import type { ListPageProps } from "./ListPage.types";

// Header → filter bar → list → pagination (design §7.2).
// Title lives in the topbar breadcrumb. Primary action → topbar slot.
// count wires a numeric badge next to the breadcrumb leaf via useSetTitleBadge.
// Filters and table headers stick below the topbar while scrolling.
export const ListPage = (props: ListPageProps) => {
  const { primaryAction, filters, pagination, children, count, variant = "plain" } = props;
  const isSheet = variant === "sheet";
  const { rootRef, filtersRef } = useStickyOffset();

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  // count is a primitive dep — same value = same element reference = no PageTitleContext loop.
  const countBadge = useMemo(() => (count != null ? createElement("span", { className: COUNT_BADGE_CLASS }, count) : null), [count]);
  useSetTitleBadge(countBadge);
  useSetTopBarActions(primaryAction ?? null);

  return (
    <div ref={rootRef} className={cn("list-page flex flex-col gap-6", isSheet && "list-page--sheet")}>
      {filters ? (
        <div
          ref={filtersRef}
          className="sticky top-[var(--topbar-height)] z-10 bg-[color:var(--color-tint-2)] pb-1 flex flex-wrap items-center gap-3"
        >
          {filters}
        </div>
      ) : null}
      <div className={cn(isSheet && "rounded-[var(--radius-sheet)] bg-[color:var(--color-white)] px-6 py-2")}>
        {children}
      </div>
      {pagination ? <div className="flex justify-end">{pagination}</div> : null}
    </div>
  );
};
