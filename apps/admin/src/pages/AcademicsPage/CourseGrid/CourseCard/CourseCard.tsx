import { FormControlLabel } from "@kalortech/shared-components";

import { COURSE_SUBJECTS_TABLE, CourseSubjectField } from "~services";

import { CourseCellEditor } from "../CourseCellEditor";
import { COURSE_GRID_COPY } from "../CourseGrid.constants";
import { CourseGridLayout } from "../CourseGrid.types";
import { rowNeedsConfirming } from "../CourseGrid.utils";
import { GridInput } from "../GridInput";
import { NeedsConfirmingChip } from "../NeedsConfirmingChip";
import { SubjectMenu } from "../SubjectMenu";
import type { CourseCardProps } from "../CourseGrid.types";

// The phone layout of one subject: its name and menu, then a labelled text area for every grade band.
export const CourseCard = (props: CourseCardProps) => {
  const { row, index, total, levels, isReadOnly, shouldFocus, handlers } = props;

  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3">
      <div className="flex items-center gap-1.5">
        <GridInput
          tableName={COURSE_SUBJECTS_TABLE}
          rowId={row.subject.id}
          field={CourseSubjectField.Name}
          effectiveValue={row.subject.name}
          ariaLabel={COURSE_GRID_COPY.subjectLabel}
          placeholder={COURSE_GRID_COPY.subjectPlaceholder}
          layout={CourseGridLayout.Mobile}
          isReadOnly={isReadOnly}
          isStrong
          shouldFocus={shouldFocus}
          onFocused={handlers.onFocused}
        />
        {rowNeedsConfirming(row) && <NeedsConfirmingChip />}
        {!isReadOnly && <SubjectMenu row={row} index={index} total={total} handlers={handlers} />}
      </div>
      {levels.map((level) => {
        const inputId = `${row.subject.id}-${level.id}-mobile`;
        return (
          <FormControlLabel key={level.id} label={level.heading} name={inputId} layout="vertical">
            <CourseCellEditor
              ariaLabel={COURSE_GRID_COPY.editCell(row.subject.name, level.heading)}
              cell={row.cells[level.id] ?? { text: "" }}
              subjectId={row.subject.id}
              levelId={level.id}
              isReadOnly={isReadOnly}
              onCommit={handlers.onCommitCell}
            />
          </FormControlLabel>
        );
      })}
    </div>
  );
};
