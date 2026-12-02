import type { ReactNode } from "react";

import type { NavLinkItem } from "~constants";

export interface PageHeadProps {
  title: string;
  lede?: string;
  // Pages between Home and this one.
  parents?: NavLinkItem[];
  // The last breadcrumb, when it is not a link.
  current?: string;
  // Sits beside the title, usually a button.
  aside?: ReactNode;
}
