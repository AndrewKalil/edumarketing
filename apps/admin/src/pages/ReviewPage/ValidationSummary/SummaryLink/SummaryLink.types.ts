import type { SummaryItem } from "../../ReviewPage.types";

export interface SummaryLinkProps {
  item: SummaryItem;
  onGoToChange: (changeId: string) => void;
}
