import { Button } from "antd";
import { Archive, ArchiveRestore, Copy, Trash2 } from "lucide-react";

import { DOCUMENT_ACTIONS_COPY, useDocumentActions } from "~components";

import type { DocumentCardMenuProps } from "../../../DocumentsPage.types";

const ICON_SIZE = 15;

// Rendered only once the menu is opened, so the actions hook (which reads announcements) does not run once per card.
export const DocumentCardMenuPanel = (props: DocumentCardMenuProps) => {
  const { entry, onDuplicated } = props;
  const { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler } =
    useDocumentActions({ entry, onDuplicated });

  return (
    <div className="flex min-w-40 flex-col">
      <Button
        type="text"
        className="justify-start"
        icon={isArchived ? <ArchiveRestore size={ICON_SIZE} /> : <Archive size={ICON_SIZE} />}
        onClick={onArchiveToggleHandler}
      >
        {isArchived ? DOCUMENT_ACTIONS_COPY.restore : DOCUMENT_ACTIONS_COPY.archive}
      </Button>
      <Button type="text" className="justify-start" icon={<Copy size={ICON_SIZE} />} onClick={onDuplicateHandler}>
        {DOCUMENT_ACTIONS_COPY.duplicate}
      </Button>
      {canDelete && (
        <Button
          type="text"
          danger
          className="justify-start"
          disabled={!isDeletable}
          icon={<Trash2 size={ICON_SIZE} />}
          onClick={onDeleteHandler}
        >
          {isDeletable ? DOCUMENT_ACTIONS_COPY.delete : DOCUMENT_ACTIONS_COPY.deleteDisabled}
        </Button>
      )}
    </div>
  );
};
