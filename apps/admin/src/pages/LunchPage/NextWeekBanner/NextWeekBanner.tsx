import { Button } from "antd";
import { AlertTriangle, Copy } from "lucide-react";

import { LUNCH_PAGE_COPY } from "../LunchPage.constants";
import { NEXT_WEEK_BANNER_ICON_SIZE } from "./NextWeekBanner.constants";
import type { NextWeekBannerProps } from "./NextWeekBanner.types";

// From Thursday on: next week has no menu yet, and one tap copies this week's. Orange so it reads as a warning.
export const NextWeekBanner = (props: NextWeekBannerProps) => {
  const { isWorking, onCopy } = props;

  return (
    <div
      role="status"
      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-4 py-3"
    >
      <div className="flex items-center gap-3">
        <AlertTriangle
          size={NEXT_WEEK_BANNER_ICON_SIZE}
          aria-hidden="true"
          className="shrink-0 text-[color:var(--color-warning)]"
        />
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-[color:var(--color-ink)]">{LUNCH_PAGE_COPY.nextWeekMissing}</span>
          <span className="text-xs text-[color:var(--color-muted)]">{LUNCH_PAGE_COPY.nextWeekMissingHint}</span>
        </div>
      </div>
      <Button
        color="orange"
        variant="solid"
        disabled={isWorking}
        icon={<Copy size={NEXT_WEEK_BANNER_ICON_SIZE} />}
        onClick={onCopy}
      >
        {LUNCH_PAGE_COPY.copyToNextWeekAction}
      </Button>
    </div>
  );
};
