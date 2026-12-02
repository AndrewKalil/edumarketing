import type { ReactNode } from "react";

export interface FooterColumnProps {
  title: string;
  links: { label: string; to: string }[];
  // Extra list items, such as a link that leaves the site.
  children?: ReactNode;
}
