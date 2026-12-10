import { PopConfirmButton } from "@kalortech/shared-components";
import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Trash2 } from "lucide-react";

import { ACHIEVEMENT_DIALOG_COPY, ACHIEVEMENT_DIALOG_ICON_SIZE } from "../AchievementDialog.constants";
import { useAchievementDialogHeader } from "./AchievementDialogHeader.hooks";
import type { AchievementDialogHeaderProps } from "./AchievementDialogHeader.types";

// The dialog's title and the item actions as icon buttons.
export const AchievementDialogHeader = (props: AchievementDialogHeaderProps) => {
  const { entry, isNewAchievement, onArchive, onDelete } = props;
  const { onRestoreHandler } = useAchievementDialogHeader(props);
  const isArchived = entry !== null && entry.archivedAt !== null;

  return (
    <div className="flex flex-wrap items-center gap-3 pr-8">
      <span className="text-[22px] font-semibold text-[color:var(--color-ink)]">
        {isNewAchievement ? ACHIEVEMENT_DIALOG_COPY.newTitle : ACHIEVEMENT_DIALOG_COPY.editTitle}
      </span>
      <span className="ml-auto flex items-center gap-1">
        {entry !== null && isNewAchievement && (
          <PopConfirmButton
            Icon={Trash2}
            size={ACHIEVEMENT_DIALOG_ICON_SIZE}
            type="text"
            danger
            tooltip={ACHIEVEMENT_DIALOG_COPY.delete}
            title={ACHIEVEMENT_DIALOG_COPY.deleteConfirm}
            okText={ACHIEVEMENT_DIALOG_COPY.deleteYes}
            cancelText={ACHIEVEMENT_DIALOG_COPY.deleteNo}
            showPopConfirm
            onConfirm={onDelete}
          />
        )}
        {!isNewAchievement && !isArchived && (
          <Tooltip title={ACHIEVEMENT_DIALOG_COPY.archive}>
            <Button
              type="text"
              aria-label={ACHIEVEMENT_DIALOG_COPY.archive}
              icon={<Archive size={ACHIEVEMENT_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onArchive}
            />
          </Tooltip>
        )}
        {isArchived && (
          <Tooltip title={ACHIEVEMENT_DIALOG_COPY.restore}>
            <Button
              type="text"
              aria-label={ACHIEVEMENT_DIALOG_COPY.restore}
              icon={<ArchiveRestore size={ACHIEVEMENT_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onRestoreHandler}
            />
          </Tooltip>
        )}
      </span>
    </div>
  );
};
