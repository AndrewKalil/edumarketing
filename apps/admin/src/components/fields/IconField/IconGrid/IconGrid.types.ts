import type { CategoryIconEntry } from "@edumarketing/domain";

export interface IconGridProps {
  icons: readonly CategoryIconEntry[];
  value: string | null;
  onPick: (icon: string) => void;
}

export interface IconGridStep {
  isRow: boolean;
  direction: -1 | 1;
}
