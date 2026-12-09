import { Button, Popconfirm, Tooltip } from "antd";
import { Archive, Trash2 } from "lucide-react";

import { GRADE_DIALOG_COPY, GRADE_ICON_SIZE } from "../../GradesSection.constants";
import type { GradeDialogHeaderProps } from "./GradeDialogHeader.types";

// The grade's title and its item actions. Delete waits until no course is taught in the grade.
export const GradeDialogHeader = (props: GradeDialogHeaderProps) => {
  const { entry, isReadOnly, onArchive, onDelete } = props;
  const isUsed = entry.courseCount > 0;
  const isDeleteDisabled = isReadOnly || isUsed;

  return (
    <div className="flex flex-wrap items-center gap-3 pr-8">
      <span className="min-w-0 truncate text-base font-semibold text-[color:var(--color-ink)]">{entry.grade.title}</span>
      <span className="ml-auto flex items-center gap-1">
        <Tooltip title={GRADE_DIALOG_COPY.archive}>
          <Button
            type="text"
            aria-label={GRADE_DIALOG_COPY.archive}
            disabled={isReadOnly}
            icon={<Archive size={GRADE_ICON_SIZE} aria-hidden="true" />}
            onClick={onArchive}
          />
        </Tooltip>
        <Popconfirm
          title={GRADE_DIALOG_COPY.deleteConfirm}
          okText={GRADE_DIALOG_COPY.deleteYes}
          cancelText={GRADE_DIALOG_COPY.deleteNo}
          okButtonProps={{ danger: true }}
          disabled={isDeleteDisabled}
          onConfirm={onDelete}
        >
          <Tooltip title={isUsed ? GRADE_DIALOG_COPY.deleteBlocked : GRADE_DIALOG_COPY.delete}>
            <span>
              <Button
                type="text"
                danger
                aria-label={GRADE_DIALOG_COPY.delete}
                disabled={isDeleteDisabled}
                icon={<Trash2 size={GRADE_ICON_SIZE} aria-hidden="true" />}
              />
            </span>
          </Tooltip>
        </Popconfirm>
      </span>
    </div>
  );
};
