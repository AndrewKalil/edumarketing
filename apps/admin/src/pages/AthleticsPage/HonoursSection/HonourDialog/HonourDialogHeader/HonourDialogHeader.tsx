import { PopConfirmButton } from "@kalortech/shared-components";
import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Trash2 } from "lucide-react";

import { HONOUR_DIALOG_COPY, HONOUR_DIALOG_ICON_SIZE } from "../HonourDialog.constants";
import { useHonourDialogHeader } from "./HonourDialogHeader.hooks";
import type { HonourDialogHeaderProps } from "./HonourDialogHeader.types";

// The dialog's title and the item actions as icon buttons.
export const HonourDialogHeader = (props: HonourDialogHeaderProps) => {
  const { entry, isNewHonour, onArchive, onDelete } = props;
  const { onRestoreHandler } = useHonourDialogHeader(props);
  const isArchived = entry !== null && entry.archivedAt !== null;

  return (
    <div className="flex flex-wrap items-center gap-3 pr-8">
      <span className="text-[22px] font-semibold text-[color:var(--color-ink)]">
        {isNewHonour ? HONOUR_DIALOG_COPY.newTitle : HONOUR_DIALOG_COPY.editTitle}
      </span>
      <span className="ml-auto flex items-center gap-1">
        {entry !== null && isNewHonour && (
          <PopConfirmButton
            Icon={Trash2}
            size={HONOUR_DIALOG_ICON_SIZE}
            type="text"
            danger
            tooltip={HONOUR_DIALOG_COPY.delete}
            title={HONOUR_DIALOG_COPY.deleteConfirm}
            okText={HONOUR_DIALOG_COPY.deleteYes}
            cancelText={HONOUR_DIALOG_COPY.deleteNo}
            showPopConfirm
            onConfirm={onDelete}
          />
        )}
        {!isNewHonour && !isArchived && (
          <Tooltip title={HONOUR_DIALOG_COPY.archive}>
            <Button
              type="text"
              aria-label={HONOUR_DIALOG_COPY.archive}
              icon={<Archive size={HONOUR_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onArchive}
            />
          </Tooltip>
        )}
        {isArchived && (
          <Tooltip title={HONOUR_DIALOG_COPY.restore}>
            <Button
              type="text"
              aria-label={HONOUR_DIALOG_COPY.restore}
              icon={<ArchiveRestore size={HONOUR_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onRestoreHandler}
            />
          </Tooltip>
        )}
      </span>
    </div>
  );
};
