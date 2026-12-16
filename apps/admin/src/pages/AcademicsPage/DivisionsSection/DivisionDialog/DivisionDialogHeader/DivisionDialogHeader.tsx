import { Button, Popconfirm, Tooltip } from "antd";
import { Archive, ArrowLeft, ArrowRight, Trash2 } from "lucide-react";

import { DIVISION_DIALOG_COPY, DIVISION_ICON_SIZE } from "../../DivisionsSection.constants";
import type { DivisionDialogHeaderProps } from "./DivisionDialogHeader.types";

// The division's name and its item actions. Both stay disabled while anything still sits under it.
export const DivisionDialogHeader = (props: DivisionDialogHeaderProps) => {
  const { view, isReadOnly, onMoveEarlier, onMoveLater, onArchive, onDelete } = props;
  const isDisabled = isReadOnly || !view.canRemove;

  return (
    <div className="flex flex-wrap items-center gap-3 pr-8">
      <span className="text-base font-semibold text-[color:var(--color-ink)]">{view.division.name}</span>
      <span className="ml-auto flex items-center gap-1">
        <Tooltip title={DIVISION_DIALOG_COPY.moveEarlier}>
          <span>
            <Button
              type="text"
              aria-label={DIVISION_DIALOG_COPY.moveEarlier}
              disabled={isReadOnly || !view.canMoveEarlier}
              icon={<ArrowLeft size={DIVISION_ICON_SIZE} aria-hidden="true" />}
              onClick={onMoveEarlier}
            />
          </span>
        </Tooltip>
        <Tooltip title={DIVISION_DIALOG_COPY.moveLater}>
          <span>
            <Button
              type="text"
              aria-label={DIVISION_DIALOG_COPY.moveLater}
              disabled={isReadOnly || !view.canMoveLater}
              icon={<ArrowRight size={DIVISION_ICON_SIZE} aria-hidden="true" />}
              onClick={onMoveLater}
            />
          </span>
        </Tooltip>
        <Tooltip title={view.canRemove ? DIVISION_DIALOG_COPY.archive : DIVISION_DIALOG_COPY.removeBlocked}>
          <span>
            <Button
              type="text"
              aria-label={DIVISION_DIALOG_COPY.archive}
              disabled={isDisabled}
              icon={<Archive size={DIVISION_ICON_SIZE} aria-hidden="true" />}
              onClick={onArchive}
            />
          </span>
        </Tooltip>
        <Popconfirm
          title={DIVISION_DIALOG_COPY.deleteConfirm}
          okText={DIVISION_DIALOG_COPY.deleteYes}
          cancelText={DIVISION_DIALOG_COPY.deleteNo}
          okButtonProps={{ danger: true }}
          disabled={isDisabled}
          onConfirm={onDelete}
        >
          <Tooltip title={view.canRemove ? DIVISION_DIALOG_COPY.delete : DIVISION_DIALOG_COPY.removeBlocked}>
            <span>
              <Button
                type="text"
                danger
                aria-label={DIVISION_DIALOG_COPY.delete}
                disabled={isDisabled}
                icon={<Trash2 size={DIVISION_ICON_SIZE} aria-hidden="true" />}
              />
            </span>
          </Tooltip>
        </Popconfirm>
      </span>
    </div>
  );
};
