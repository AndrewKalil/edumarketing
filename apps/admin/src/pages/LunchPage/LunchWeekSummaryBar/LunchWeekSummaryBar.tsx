import { LUNCH_WEEKDAYS } from "@edumarketing/domain";
import { Button } from "antd";
import { ChevronDown, ChevronUp } from "lucide-react";

import { LUNCH_WEEK_SUMMARY_COPY, LUNCH_WEEK_SUMMARY_ICON_SIZE } from "./LunchWeekSummaryBar.constants";
import { formatLunchWeekSummary, formatUnconfirmedDays } from "./LunchWeekSummaryBar.utils";
import type { LunchWeekSummaryBarProps } from "./LunchWeekSummaryBar.types";

// One line about the shown week (days with a menu, item count, days still to be confirmed) and the Week details toggle.
export const LunchWeekSummaryBar = (props: LunchWeekSummaryBarProps) => {
  const { summary, week, isDetailsOpen, onToggleDetails } = props;
  const unconfirmedText = formatUnconfirmedDays(summary.unconfirmedDates);
  const ChevronIcon = isDetailsOpen ? ChevronUp : ChevronDown;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <p className="m-0 flex flex-wrap items-baseline gap-x-2 text-sm text-[color:var(--color-ink)]">
        <span>{formatLunchWeekSummary({ summary, daysPerWeek: LUNCH_WEEKDAYS.length })}</span>
        {unconfirmedText === null ? null : (
          <span className="text-[color:var(--color-muted)]">{unconfirmedText}.</span>
        )}
      </p>
      <div className="flex min-w-0 items-center gap-2">
        {isDetailsOpen || !week.title ? null : (
          <span className="truncate text-sm text-[color:var(--color-muted)]">{week.title}</span>
        )}
        <Button
          type="text"
          aria-expanded={isDetailsOpen}
          iconPlacement="end"
          icon={<ChevronIcon size={LUNCH_WEEK_SUMMARY_ICON_SIZE} />}
          onClick={onToggleDetails}
        >
          {LUNCH_WEEK_SUMMARY_COPY.weekDetails}
        </Button>
      </div>
    </div>
  );
};
