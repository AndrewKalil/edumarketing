import { Button } from "antd";

import { LUNCH_EMPTY_WEEK_COPY } from "./LunchEmptyWeek.constants";
import type { LunchEmptyWeekProps } from "./LunchEmptyWeek.types";

// A week with no menu yet: copy last week's, or just add the first item below. Nothing is stored until then.
export const LunchEmptyWeek = (props: LunchEmptyWeekProps) => {
  const { canCopyLast, isWorking, onCopyLast } = props;

  return (
    <div className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-white)] px-6 py-5">
      <p className="m-0 text-sm font-medium text-[color:var(--color-ink)]">{LUNCH_EMPTY_WEEK_COPY.title}</p>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{LUNCH_EMPTY_WEEK_COPY.hint}</p>
      <Button disabled={!canCopyLast || isWorking} onClick={onCopyLast}>
        {LUNCH_EMPTY_WEEK_COPY.copyLastWeek}
      </Button>
      {canCopyLast ? null : (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{LUNCH_EMPTY_WEEK_COPY.copyUnavailable}</p>
      )}
    </div>
  );
};
