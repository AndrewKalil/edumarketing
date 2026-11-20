import type { LunchWeek } from "@edumarketing/domain";

import type { LunchWeekSummary } from "../LunchPage.types";

export interface LunchWeekSummaryBarProps {
  summary: LunchWeekSummary;
  week: LunchWeek;
  isDetailsOpen: boolean;
  onToggleDetails: () => void;
}

export interface FormatLunchWeekSummaryOptions {
  summary: LunchWeekSummary;
  daysPerWeek: number;
}
