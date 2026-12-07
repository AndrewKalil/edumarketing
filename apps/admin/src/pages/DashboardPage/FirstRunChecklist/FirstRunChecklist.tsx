import { Button } from "antd";

import { useCurrentSchool } from "~hooks";

import { DashboardCard } from "../DashboardCard";
import { ChecklistItem } from "./ChecklistItem";
import { CHECKLIST_COPY, CHECKLIST_PATHS, PERCENT_FACTOR } from "./FirstRunChecklist.constants";
import { getChecklistState, getProgressText } from "./FirstRunChecklist.utils";
import { useChecklistInputs, useHideChecklist } from "./hooks";

// Shows until every item is done. Hiding is per viewer and per school, and can be undone.
export const FirstRunChecklist = () => {
  const { getSchoolPath } = useCurrentSchool();
  const { inputs, schoolId, userId } = useChecklistInputs();
  const { isHidden, onHideHandler, onRestoreHandler } = useHideChecklist({ userId, schoolId });

  if (!inputs) return null;

  const state = getChecklistState(inputs);
  if (state.doneCount === state.totalCount) return null;

  if (isHidden) {
    return (
      <div>
        <Button type="link" onClick={onRestoreHandler}>
          {CHECKLIST_COPY.show}
        </Button>
      </div>
    );
  }

  const progressText = getProgressText(state);
  const progressPercent = Math.round((state.doneCount / state.totalCount) * PERCENT_FACTOR);

  return (
    <DashboardCard title={CHECKLIST_COPY.title}>
      <div className="flex flex-col gap-2">
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{progressText}</p>
        <div
          role="progressbar"
          aria-label={CHECKLIST_COPY.progressLabel}
          aria-valuemin={0}
          aria-valuemax={state.totalCount}
          aria-valuenow={state.doneCount}
          aria-valuetext={progressText}
          className="h-2 w-full overflow-hidden rounded-full bg-[color:var(--color-tint-2)]"
        >
          <div className="h-full bg-[color:var(--color-primary)]" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>
      <ul className="m-0 flex list-none flex-col p-0">
        {state.items.map((item) => (
          <ChecklistItem key={item.key} item={item} to={getSchoolPath(CHECKLIST_PATHS[item.key])} />
        ))}
      </ul>
      <div>
        <Button type="text" onClick={onHideHandler}>
          {CHECKLIST_COPY.hide}
        </Button>
      </div>
    </DashboardCard>
  );
};
