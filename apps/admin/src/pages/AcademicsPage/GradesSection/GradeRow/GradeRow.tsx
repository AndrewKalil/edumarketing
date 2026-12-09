import { Button, Tooltip } from "antd";
import { Archive } from "lucide-react";

import { ListRowStatus } from "~components";

import { GRADE_ICON_SIZE, GRADES_COPY } from "../GradesSection.constants";
import { getFirstLine, getGradeStatus } from "../GradesSection.utils";
import { GradeThumbnail } from "../GradeThumbnail";
import { useGradeRow } from "./GradeRow.hooks";
import type { GradeRowProps } from "./GradeRow.types";

// One grade: photo, title, first line of the description and its one exception. The row opens the dialog.
export const GradeRow = (props: GradeRowProps) => {
  const { entry, isReadOnly, toolClassName } = props;
  const { grade } = entry;
  const { onEditHandler, onArchiveHandler } = useGradeRow(props);
  const status = getGradeStatus(grade);
  const description = getFirstLine(grade.description);

  return (
    <div className="flex min-w-0 items-center gap-1">
      <button
        type="button"
        aria-label={GRADES_COPY.open(grade.title)}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-1 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onEditHandler}
      >
        <GradeThumbnail imageMediaId={grade.imageMediaId} />
        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-[color:var(--color-ink)]">{grade.title}</span>
            <span className="truncate text-[13px] text-[color:var(--color-muted)]">
              {description || GRADES_COPY.noDescription}
            </span>
          </span>
          {status !== null && <ListRowStatus kind={status} label={GRADES_COPY.needsDescription} />}
        </span>
      </button>
      {!isReadOnly && (
        <Tooltip title={GRADES_COPY.archive}>
          <Button
            type="text"
            aria-label={GRADES_COPY.archiveGrade(grade.title)}
            icon={<Archive size={GRADE_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      )}
    </div>
  );
};
