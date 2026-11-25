import { PopConfirmButton } from "@kalortech/shared-components";
import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Trash2 } from "lucide-react";

import { AthleticsStatus, ATHLETICS_PAGE_COPY } from "../../AthleticsPage.constants";
import { AthleticsStatusBadge } from "../../AthleticsStatusBadge";
import { TEAM_DIALOG_COPY, TEAM_DIALOG_ICON_SIZE } from "../TeamDialog.constants";
import { useTeamDialogHeader } from "./TeamDialogHeader.hooks";
import type { TeamDialogHeaderProps } from "./TeamDialogHeader.types";

// The team's name and status, and the item actions as icon buttons.
export const TeamDialogHeader = (props: TeamDialogHeaderProps) => {
  const { entry, isNewTeam, onArchive, onDelete } = props;
  const { onRestoreHandler } = useTeamDialogHeader(props);

  return (
    <div className="flex flex-wrap items-center gap-3 pr-8">
      <span className="text-base font-semibold text-[color:var(--color-ink)]">
        {entry.name.trim() || ATHLETICS_PAGE_COPY.untitledTeam}
      </span>
      <AthleticsStatusBadge status={entry.status} />
      <span className="ml-auto flex items-center gap-1">
        {isNewTeam && (
          <PopConfirmButton
            Icon={Trash2}
            size={TEAM_DIALOG_ICON_SIZE}
            type="text"
            danger
            tooltip={TEAM_DIALOG_COPY.delete}
            title={TEAM_DIALOG_COPY.deleteConfirm}
            okText={TEAM_DIALOG_COPY.deleteYes}
            cancelText={TEAM_DIALOG_COPY.deleteNo}
            showPopConfirm
            onConfirm={onDelete}
          />
        )}
        {!isNewTeam && entry.status !== AthleticsStatus.Archived && (
          <Tooltip title={TEAM_DIALOG_COPY.archive}>
            <Button
              type="text"
              aria-label={TEAM_DIALOG_COPY.archive}
              icon={<Archive size={TEAM_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onArchive}
            />
          </Tooltip>
        )}
        {entry.status === AthleticsStatus.Archived && (
          <Tooltip title={TEAM_DIALOG_COPY.restore}>
            <Button
              type="text"
              aria-label={TEAM_DIALOG_COPY.restore}
              icon={<ArchiveRestore size={TEAM_DIALOG_ICON_SIZE} aria-hidden="true" />}
              onClick={onRestoreHandler}
            />
          </Tooltip>
        )}
      </span>
    </div>
  );
};
