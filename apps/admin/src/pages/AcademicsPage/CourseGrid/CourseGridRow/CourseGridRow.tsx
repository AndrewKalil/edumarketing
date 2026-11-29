import { COURSE_SUBJECTS_TABLE, CourseSubjectField } from "~services";

import { CourseCell } from "../CourseCell";
import { COURSE_GRID_COPY } from "../CourseGrid.constants";
import { CourseGridLayout } from "../CourseGrid.types";
import { canAddColumn, getGridTemplate, rowNeedsConfirming } from "../CourseGrid.utils";
import { GridInput } from "../GridInput";
import { NeedsConfirmingChip } from "../NeedsConfirmingChip";
import { SubjectMenu } from "../SubjectMenu";
import type { CourseGridRowProps } from "../CourseGrid.types";

// One subject across the grid: its name, a cell for every grade band, and the row's chip and menu.
export const CourseGridRow = (props: CourseGridRowProps) => {
  const { row, index, total, levels, isReadOnly, shouldFocus, handlers } = props;
  const hasAddColumn = canAddColumn(levels.length) && !isReadOnly;

  return (
    <div
      className="grid items-start border-b border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] py-2 transition-colors duration-100 hover:bg-[color:var(--color-tint-hover)] motion-reduce:transition-none"
      style={{ gridTemplateColumns: getGridTemplate({ levelCount: levels.length, hasAddColumn }) }}
    >
      <div className="flex px-1.5">
        <GridInput
          tableName={COURSE_SUBJECTS_TABLE}
          rowId={row.subject.id}
          field={CourseSubjectField.Name}
          effectiveValue={row.subject.name}
          ariaLabel={COURSE_GRID_COPY.subjectLabel}
          placeholder={COURSE_GRID_COPY.subjectPlaceholder}
          layout={CourseGridLayout.Desktop}
          isReadOnly={isReadOnly}
          isStrong
          shouldFocus={shouldFocus}
          onFocused={handlers.onFocused}
        />
      </div>
      {levels.map((level) => (
        <div key={level.id} className="min-w-0 px-1.5">
          <CourseCell
            subject={row.subject}
            level={level}
            cell={row.cells[level.id] ?? { text: "" }}
            isReadOnly={isReadOnly}
            onCommit={handlers.onCommitCell}
          />
        </div>
      ))}
      {hasAddColumn && <div />}
      <div className="flex items-center justify-end gap-1.5 pr-1.5 pt-1.5">
        {rowNeedsConfirming(row) && <NeedsConfirmingChip />}
        {!isReadOnly && <SubjectMenu row={row} index={index} total={total} handlers={handlers} />}
      </div>
    </div>
  );
};
