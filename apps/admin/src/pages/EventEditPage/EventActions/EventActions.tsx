import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Copy, Trash2 } from "lucide-react";

import { EVENT_ACTIONS_COPY } from "./EventActions.constants";
import { useEventActions } from "./EventActions.hooks";
import type { EventActionsProps } from "./EventActions.types";

const ICON_SIZE = 15;

export const EventActions = (props: EventActionsProps) => {
  const { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler } =
    useEventActions(props);

  return (
    <div className="flex items-center gap-1">
      <Tooltip title={isArchived ? EVENT_ACTIONS_COPY.restore : EVENT_ACTIONS_COPY.archive} placement="bottomRight">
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
      <Tooltip title={EVENT_ACTIONS_COPY.duplicate} placement="bottomRight">
        <Button
          type="text"
          icon={<Copy size={ICON_SIZE} className="text-[color:var(--color-primary)]" />}
          onClick={onDuplicateHandler}
        />
      </Tooltip>
      {canDelete && (
        <Tooltip
          title={isDeletable ? EVENT_ACTIONS_COPY.delete : EVENT_ACTIONS_COPY.deleteDisabled}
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
