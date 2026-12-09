import { COURSE_PAGE_COPY } from "../CourseEditPage.constants";
import { CourseSheet } from "../CourseSheet";
import { CopyMaterialsDialog } from "./CopyMaterialsDialog";
import { useCourseGradesCard } from "./CourseGradesCard.hooks";
import { GradeChips } from "./GradeChips";
import { GradeList } from "./GradeList";
import { GradeMaterialsPanel } from "./GradeMaterialsPanel";
import type { CourseGradesCardProps } from "./CourseGradesCard.types";

// "Taught in" chips, then the taught grades on the left and the open grade's books and curriculum on the right.
// On phones the grade list is a chip row above the panel.
export const CourseGradesCard = (props: CourseGradesCardProps) => {
  const {
    isReadOnly,
    gradeGroups,
    taughtGrades,
    taughtGradeIds,
    selected,
    copyTargets,
    isCopyOpen,
    onToggleGradeHandler,
    onSelectRowHandler,
    onOpenCopyHandler,
    onCloseCopyHandler,
    onConfirmCopyHandler,
  } = useCourseGradesCard(props);

  return (
    <CourseSheet title={COURSE_PAGE_COPY.gradesTitle} subtitle={COURSE_PAGE_COPY.gradesSubtitle}>
      <GradeChips
        groups={gradeGroups}
        taughtGradeIds={taughtGradeIds}
        isReadOnly={isReadOnly}
        onToggle={onToggleGradeHandler}
      />
      {selected === null ? (
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.noGrades}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
          <GradeList taughtGrades={taughtGrades} selectedRowId={selected.row.id} onSelect={onSelectRowHandler} />
          <GradeMaterialsPanel
            key={selected.row.id}
            taughtGrade={selected}
            canCopy={!isReadOnly && copyTargets.length > 0}
            onCopy={onOpenCopyHandler}
          />
        </div>
      )}
      {isCopyOpen && selected !== null && (
        <CopyMaterialsDialog
          source={selected}
          targets={copyTargets}
          onConfirm={onConfirmCopyHandler}
          onCancel={onCloseCopyHandler}
        />
      )}
    </CourseSheet>
  );
};
