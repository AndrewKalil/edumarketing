import { Modal } from "antd";

import { DialogDoneFooter, SwitchField, TextAreaField, TextField } from "~components";
import { DIVISIONS_TABLE, DivisionField } from "~services";

import { DIVISION_DIALOG_COPY, DIVISION_DIALOG_MAX_WIDTH } from "../DivisionsSection.constants";
import { useDivisionDialog } from "./DivisionDialog.hooks";
import { DivisionDialogHeader } from "./DivisionDialogHeader";
import { DivisionGradesLink } from "./DivisionGradesLink";
import { DivisionLeaderFields } from "./DivisionLeaderFields";
import { DivisionParentField } from "./DivisionParentField";
import { DivisionPreview } from "./DivisionPreview";
import type { DivisionDialogProps } from "./DivisionDialog.types";

// One division, edited without leaving the chart. Every field autosaves into my draft, so the only button is Done.
export const DivisionDialog = (props: DivisionDialogProps) => {
  const { view, divisions, divisionOptions, leaderOptions, isReadOnly, onClose } = props;
  const { onArchiveHandler, onDeleteHandler, onMoveEarlierHandler, onMoveLaterHandler } = useDivisionDialog(props);

  return (
    <Modal
      open={view !== null}
      destroyOnHidden
      width={DIVISION_DIALOG_MAX_WIDTH}
      title={
        view && (
          <DivisionDialogHeader
            view={view}
            isReadOnly={isReadOnly}
            onMoveEarlier={onMoveEarlierHandler}
            onMoveLater={onMoveLaterHandler}
            onArchive={onArchiveHandler}
            onDelete={onDeleteHandler}
          />
        )
      }
      onCancel={onClose}
      footer={<DialogDoneFooter onDone={onClose} />}
    >
      {view && (
        <div key={view.division.id} className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_248px]">
          <div className="flex min-w-0 flex-col gap-5">
            <TextField
              label={DIVISION_DIALOG_COPY.nameLabel}
              tableName={DIVISIONS_TABLE}
              rowId={view.division.id}
              field={DivisionField.Name}
              effectiveValue={view.division.name}
              isRequired
            />
            <DivisionParentField division={view.division} divisions={divisions} divisionOptions={divisionOptions} />
            <DivisionLeaderFields view={view} leaderOptions={leaderOptions} />
            <TextAreaField
              label={DIVISION_DIALOG_COPY.descriptionLabel}
              tableName={DIVISIONS_TABLE}
              rowId={view.division.id}
              field={DivisionField.Description}
              effectiveValue={view.division.description}
              placeholder={DIVISION_DIALOG_COPY.descriptionPlaceholder}
              rows={4}
            />
            <DivisionGradesLink view={view} />
          </div>
          <div className="flex flex-col gap-5">
            <DivisionPreview view={view} isReadOnly={isReadOnly} />
            <div className="flex flex-col gap-1">
              <SwitchField
                label={DIVISION_DIALOG_COPY.showOnSiteLabel}
                tableName={DIVISIONS_TABLE}
                rowId={view.division.id}
                field={DivisionField.ShowOnSite}
                effectiveValue={view.division.showOnSite}
              />
              <p className="m-0 text-xs text-[color:var(--color-muted)]">{DIVISION_DIALOG_COPY.showOnSiteHelp}</p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};
