import { useSetTitleBadge, useSetTopBarActions } from "~hooks";

import type { EditPageProps } from "./EditPage.types";

// Autosaved edit screen. Title lives in the topbar breadcrumb (via useSetPageTitle called by the page).
// Status badge → breadcrumb adornment. Actions (overflow menu) → topbar slot. No Save button.
export const EditPage = (props: EditPageProps) => {
  const { statusBadge, visibilityText, actions, children } = props;

  useSetTitleBadge(statusBadge ?? null);
  useSetTopBarActions(actions ?? null);

  return (
    <div className="flex flex-col gap-6">
      {visibilityText ? (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{visibilityText}</p>
      ) : null}
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
};
