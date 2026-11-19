import type { SummaryItem } from "../ReviewPage.types";

export interface ValidationSummaryProps {
  items: SummaryItem[];
  onGoToChange: (changeId: string) => void;
}
