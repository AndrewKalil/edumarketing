import type { ListRowStatusKind } from "./ListRowStatus.constants";

export interface ListRowStatusProps {
  kind: ListRowStatusKind;
  // What needs doing, e.g. "Needs a description". Hidden uses its own label.
  label?: string;
}
