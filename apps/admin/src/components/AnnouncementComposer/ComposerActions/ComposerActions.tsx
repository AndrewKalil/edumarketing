import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Copy, Trash2 } from "lucide-react";

import { FacebookShareButton } from "../../FacebookShareButton";
import { COMPOSER_ACTIONS_COPY } from "./ComposerActions.constants";
import { useComposerActions } from "./ComposerActions.hooks";
import type { ComposerActionsProps } from "./ComposerActions.types";

const ICON_SIZE = 15;

export const ComposerActions = (props: ComposerActionsProps) => {
  const { announcement, status } = props;
  const { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler } =
    useComposerActions(props);

  return (
    <div className="flex items-center gap-1">
      <FacebookShareButton slug={announcement.slug} status={status} iconSize={ICON_SIZE} placement="bottomRight" />
      <Tooltip title={isArchived ? COMPOSER_ACTIONS_COPY.restore : COMPOSER_ACTIONS_COPY.archive} placement="bottomRight">
        <Button
          type="text"
          icon={isArchived ? <ArchiveRestore size={ICON_SIZE} /> : <Archive size={ICON_SIZE} />}
          onClick={onArchiveToggleHandler}
        />
      </Tooltip>
      <Tooltip title={COMPOSER_ACTIONS_COPY.duplicate} placement="bottomRight">
        <Button
          type="text"
          icon={<Copy size={ICON_SIZE} />}
          onClick={onDuplicateHandler}
        />
      </Tooltip>
      {canDelete && (
        <Tooltip
          title={isDeletable ? COMPOSER_ACTIONS_COPY.delete : COMPOSER_ACTIONS_COPY.deleteDisabled}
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
