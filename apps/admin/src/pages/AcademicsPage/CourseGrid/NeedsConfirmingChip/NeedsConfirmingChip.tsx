import { COURSE_GRID_COPY } from "../CourseGrid.constants";

export const NeedsConfirmingChip = () => (
  <span className="whitespace-nowrap rounded-full border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-warning)]">
    {COURSE_GRID_COPY.needsConfirming}
  </span>
);
