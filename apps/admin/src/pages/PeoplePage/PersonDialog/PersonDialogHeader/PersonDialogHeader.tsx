import { PopConfirmButton } from "@kalortech/shared-components";
import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Trash2 } from "lucide-react";

import { PersonStatus } from "../../PeoplePage.constants";
import { PersonStatusBadge } from "../../PersonStatusBadge";
import { PERSON_DIALOG_COPY, PERSON_DIALOG_ICON_SIZE } from "../PersonDialog.constants";
import { usePersonDialogHeader } from "./PersonDialogHeader.hooks";
import type { PersonDialogHeaderProps } from "./PersonDialogHeader.types";

// The person's name and status, the reason they cannot publish yet, and the item actions as icon buttons.
export const PersonDialogHeader = (props: PersonDialogHeaderProps) => {
  const { entry, isNewPerson, onArchive, onDelete } = props;
  const { displayName, reason, onRestoreHandler } = usePersonDialogHeader(props);

  return (
    <div className="flex flex-col gap-1 pr-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-base font-semibold text-[color:var(--color-ink)]">{displayName}</span>
        <PersonStatusBadge status={entry.status} />
        <span className="ml-auto flex items-center gap-1">
          {isNewPerson && (
            <PopConfirmButton
              Icon={Trash2}
              size={PERSON_DIALOG_ICON_SIZE}
              type="text"
              danger
              tooltip={PERSON_DIALOG_COPY.delete}
              title={PERSON_DIALOG_COPY.deleteConfirm}
              okText={PERSON_DIALOG_COPY.deleteYes}
              cancelText={PERSON_DIALOG_COPY.deleteNo}
              showPopConfirm
              onConfirm={onDelete}
            />
          )}
          {!isNewPerson && entry.status !== PersonStatus.Archived && (
            <Tooltip title={PERSON_DIALOG_COPY.archive}>
              <Button
                type="text"
                aria-label={PERSON_DIALOG_COPY.archive}
                icon={<Archive size={PERSON_DIALOG_ICON_SIZE} aria-hidden="true" />}
                onClick={onArchive}
              />
            </Tooltip>
          )}
          {entry.status === PersonStatus.Archived && (
            <Tooltip title={PERSON_DIALOG_COPY.restore}>
              <Button
                type="text"
                aria-label={PERSON_DIALOG_COPY.restore}
                icon={<ArchiveRestore size={PERSON_DIALOG_ICON_SIZE} aria-hidden="true" />}
                onClick={onRestoreHandler}
              />
            </Tooltip>
          )}
        </span>
      </div>
      {reason && <p className="m-0 text-sm font-normal text-[color:var(--color-warning)]">{reason}</p>}
    </div>
  );
};
