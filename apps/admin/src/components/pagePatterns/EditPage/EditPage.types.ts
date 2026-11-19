import type { ReactNode } from "react";

export interface EditPageProps {
  // title is kept for now but no longer rendered — the breadcrumb (useSetPageTitle) is the single title source.
  title?: string;
  statusBadge?: ReactNode;
  // One sentence saying who can see this item, e.g. "Visible on the public site".
  visibilityText?: ReactNode;
  // Right-aligned in the topbar, e.g. an overflow menu with Archive and Delete.
  actions?: ReactNode;
  // The form, as cards. There is no action bar: fields autosave.
  children: ReactNode;
}
