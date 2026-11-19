import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Copy, Trash2 } from "lucide-react";

import { ANNOUNCEMENT_ACTIONS_COPY } from "./AnnouncementActions.constants";
import { useAnnouncementActions } from "./AnnouncementActions.hooks";
import type { AnnouncementActionsProps } from "./AnnouncementActions.types";

const ICON_SIZE = 15;

export const AnnouncementActions = (props: AnnouncementActionsProps) => {
  const { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler } =
    useAnnouncementActions(props);

  return (
    <div className="flex items-center gap-1">
      <Tooltip title={isArchived ? ANNOUNCEMENT_ACTIONS_COPY.restore : ANNOUNCEMENT_ACTIONS_COPY.archive} placement="bottomRight">
        <Button
          type="text"
          icon={
            isArchived ? (
              <ArchiveRestore size={ICON_SIZE} className="text-[color:var(--color-primary)]" />
            ) : (
              <Archive size={ICON_SIZE} className="text-[color:var(--color-primary)]" />
            )
          }
          onClick={onArchiveToggleHandler}
        />
      </Tooltip>
      <Tooltip title={ANNOUNCEMENT_ACTIONS_COPY.duplicate} placement="bottomRight">
        <Button
          type="text"
          icon={<Copy size={ICON_SIZE} className="text-[color:var(--color-primary)]" />}
          onClick={onDuplicateHandler}
        />
      </Tooltip>
      {canDelete && (
        <Tooltip
          title={isDeletable ? ANNOUNCEMENT_ACTIONS_COPY.delete : ANNOUNCEMENT_ACTIONS_COPY.deleteDisabled}
          placement="bottomRight"
        >
          <span>
            <Button
              type="text"
              danger
              disabled={!isDeletable}
              icon={<Trash2 size={ICON_SIZE} />}
              onClick={onDeleteHandler}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};
