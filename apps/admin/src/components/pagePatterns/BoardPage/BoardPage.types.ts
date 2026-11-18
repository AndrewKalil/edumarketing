import type { ReactNode } from "react";

export interface BoardPageProps {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  // The editable structured layout (a lunch week, a people grid).
  children: ReactNode;
}
