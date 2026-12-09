import { Button, Modal } from "antd";

import { SwitchField, TextAreaField, TextField } from "~components";
import { GRADES_TABLE, GradeField } from "~services";

import { GRADE_DIALOG_COPY, GRADE_DIALOG_MAX_WIDTH } from "../GradesSection.constants";
import { useGradeDialog } from "./GradeDialog.hooks";
import { GradeDialogHeader } from "./GradeDialogHeader";
import { GradeDivisionField } from "./GradeDivisionField";
import { GradePreview } from "./GradePreview";
import type { GradeDialogProps } from "./GradeDialog.types";

// One grade, edited without leaving the list. Every field autosaves into my draft, so the only button is Done.
export const GradeDialog = (props: GradeDialogProps) => {
  const { entry, grades, divisionOptions, isReadOnly, onClose } = props;
  const { onArchiveHandler, onDeleteHandler } = useGradeDialog(props);

  return (
    <Modal
      open={entry !== null}
      destroyOnHidden
      width={GRADE_DIALOG_MAX_WIDTH}
      title={
        entry && (
          <GradeDialogHeader entry={entry} isReadOnly={isReadOnly} onArchive={onArchiveHandler} onDelete={onDeleteHandler} />
        )
      }
      onCancel={onClose}
      footer={
        <Button type="primary" onClick={onClose}>
          {GRADE_DIALOG_COPY.done}
        </Button>
      }
    >
      {entry && (
        <div key={entry.id} className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_248px]">
          <div className="flex min-w-0 flex-col gap-5">
            <TextField
              label={GRADE_DIALOG_COPY.titleLabel}
              tableName={GRADES_TABLE}
              rowId={entry.id}
              field={GradeField.Title}
              effectiveValue={entry.grade.title}
              isRequired
            />
            <GradeDivisionField grade={entry.grade} grades={grades} divisionOptions={divisionOptions} />
            <TextAreaField
              label={GRADE_DIALOG_COPY.descriptionLabel}
              tableName={GRADES_TABLE}
              rowId={entry.id}
              field={GradeField.Description}
              effectiveValue={entry.grade.description}
              placeholder={GRADE_DIALOG_COPY.descriptionPlaceholder}
              rows={4}
            />
          </div>
          <div className="flex flex-col gap-5">
            <GradePreview grade={entry.grade} isReadOnly={isReadOnly} />
            <div className="flex flex-col gap-1">
              <SwitchField
                label={GRADE_DIALOG_COPY.showOnSiteLabel}
                tableName={GRADES_TABLE}
                rowId={entry.id}
                field={GradeField.ShowOnSite}
                effectiveValue={entry.grade.showOnSite}
              />
              <p className="m-0 text-xs text-[color:var(--color-muted)]">{GRADE_DIALOG_COPY.showOnSiteHelp}</p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
