import type { ReactNode } from "react";

export interface EditPageProps {
  title: string;
  statusBadge?: ReactNode;
  // One sentence saying who can see this item, e.g. "Visible on the public site".
  visibilityText?: ReactNode;
  // Right-aligned in the header, e.g. an overflow menu with Archive and Delete.
  actions?: ReactNode;
  // The form, as cards. There is no action bar: fields autosave.
  children: ReactNode;
}
