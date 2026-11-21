import { Button, Tooltip } from "antd";
import { Archive, ArchiveRestore, Copy, Trash2 } from "lucide-react";

import { DOCUMENT_ACTIONS_COPY } from "./DocumentActionButtons.constants";
import { useDocumentActions } from "./DocumentActionButtons.hooks";
import type { DocumentActionButtonsProps } from "./DocumentActionButtons.types";

const ICON_SIZE = 15;

// Individual icon buttons with tooltips, shown in the modal footer.
export const DocumentActionButtons = (props: DocumentActionButtonsProps) => {
  const { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler } =
    useDocumentActions(props);
  const archiveLabel = isArchived ? DOCUMENT_ACTIONS_COPY.restore : DOCUMENT_ACTIONS_COPY.archive;

  return (
    <div className="flex items-center gap-1">
      <Tooltip title={archiveLabel}>
        <Button
          type="text"
          aria-label={archiveLabel}
          icon={isArchived ? <ArchiveRestore size={ICON_SIZE} /> : <Archive size={ICON_SIZE} />}
          onClick={onArchiveToggleHandler}
        />
      </Tooltip>
      <Tooltip title={DOCUMENT_ACTIONS_COPY.duplicate}>
        <Button
          type="text"
          aria-label={DOCUMENT_ACTIONS_COPY.duplicate}
          icon={<Copy size={ICON_SIZE} />}
          onClick={onDuplicateHandler}
        />
      </Tooltip>
      {canDelete && (
        <Tooltip title={isDeletable ? DOCUMENT_ACTIONS_COPY.delete : DOCUMENT_ACTIONS_COPY.deleteDisabled}>
          <span>
            <Button
              type="text"
              danger
              disabled={!isDeletable}
              aria-label={DOCUMENT_ACTIONS_COPY.delete}
              icon={<Trash2 size={ICON_SIZE} />}
              onClick={onDeleteHandler}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};
