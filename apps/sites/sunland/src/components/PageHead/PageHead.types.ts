import type { ReactNode } from "react";
import type { To } from "react-router-dom";

export interface PageHeadProps {
  title: string;
  lede?: string;
  // Pages between Home and this one.
  parents?: PageHeadParent[];
  // The last breadcrumb, when it is not a link.
  current?: string;
  // Sits beside the title, usually a button.
  aside?: ReactNode;
}

export interface PageHeadParent {
  label: string;
  // A path, or a path with a query string.
  to: To;
}
