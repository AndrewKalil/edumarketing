import { Link } from "react-router-dom";

import { DIVISION_DIALOG_COPY, GRADES_LINK } from "../../DivisionsSection.constants";
import type { DivisionGradesLinkProps } from "./DivisionGradesLink.types";

// Grades are set on the Grades section; this says which ones fall in the division and where to change them.
export const DivisionGradesLink = (props: DivisionGradesLinkProps) => {
  const { view } = props;
  const { gradeRangeLabel, hasGradesInSubdivisions } = view;
  const label = hasGradesInSubdivisions ? DIVISION_DIALOG_COPY.gradesThroughSubdivisions(gradeRangeLabel) : gradeRangeLabel;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium text-[color:var(--color-ink)]">{DIVISION_DIALOG_COPY.gradesLabel}</span>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-solid border-[color:var(--color-line)] px-3 py-2">
        <span className="text-sm text-[color:var(--color-muted)]">{label || DIVISION_DIALOG_COPY.gradesNone}</span>
        <Link to={GRADES_LINK} className="text-sm text-[color:var(--color-primary)] hover:underline">
          {DIVISION_DIALOG_COPY.gradesLink}
        </Link>
      </div>
    </div>
  );
};
