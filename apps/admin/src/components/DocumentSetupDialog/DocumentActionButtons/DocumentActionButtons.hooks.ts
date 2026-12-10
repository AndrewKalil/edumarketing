import { useCallback, useMemo } from "react";
import { Modal } from "antd";

import { useAutosaveRow, useDocumentUsage, usePermissions } from "~hooks";
import { DOCUMENTS_TABLE } from "~services";

import { DOCUMENT_ACTIONS_COPY } from "./DocumentActionButtons.constants";
import type { DocumentActionsOptions } from "./DocumentActionButtons.types";

// Archive and restore are for anyone who can edit; delete only for school admins, and only on archived or draft-made rows.
// Shared by the modal footer buttons and the card menu.
export const useDocumentActions = (options: DocumentActionsOptions) => {
  const { entry, onDuplicated, onDeleted } = options;
  const { document, isNew } = entry;
  const { id, name, type, grade, schoolYearId, description, fileMediaId, archivedAt } = document;
  const { archiveRow, restoreRow, deleteRow, createRow } = useAutosaveRow();
  const { can } = usePermissions();
  const usage = useDocumentUsage(id);
  const target = useMemo(() => ({ tableName: DOCUMENTS_TABLE, rowId: id }), [id]);

  const isArchived = archivedAt !== null;
  const canDelete = can.deleteContent();
  const isDeletable = isArchived || isNew;

  // A used document asks first and names what it affects; an unused one archives straight away.
  const onArchiveToggleHandler = useCallback(() => {
    if (isArchived) {
      restoreRow(target);
      return;
    }
    if (usage.length === 0) {
      archiveRow(target);
      return;
    }
    Modal.confirm({
      title: DOCUMENT_ACTIONS_COPY.archiveTitle,
      content: DOCUMENT_ACTIONS_COPY.usedBy(usage.length, usage.map((item) => item.title).join(", ")),
      okText: DOCUMENT_ACTIONS_COPY.archiveOk,
      cancelText: DOCUMENT_ACTIONS_COPY.cancel,
      onOk: () => archiveRow(target),
    });
  }, [isArchived, usage, archiveRow, restoreRow, target]);

  const onDuplicateHandler = useCallback(() => {
    const copyId = createRow({
      tableName: DOCUMENTS_TABLE,
      initialValues: {
        name: `${name} ${DOCUMENT_ACTIONS_COPY.copySuffix}`,
        grade,
        schoolYearId,
        description,
        fileMediaId,
        ...(type === null ? {} : { type }),
      },
    });
    onDuplicated(copyId);
  }, [createRow, onDuplicated, name, type, grade, schoolYearId, description, fileMediaId]);

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: DOCUMENT_ACTIONS_COPY.deleteTitle,
      content: DOCUMENT_ACTIONS_COPY.deleteContent,
      okText: DOCUMENT_ACTIONS_COPY.deleteOk,
      cancelText: DOCUMENT_ACTIONS_COPY.cancel,
      okButtonProps: { danger: true },
      // Run after the confirm has closed: removing the row closes the parent dialog, and two overlays unmounting in
      // the same tick leaves antd's page scroll lock behind.
      afterClose: () => {
        deleteRow(target);
        onDeleted?.();
      },
    });
  }, [deleteRow, target, onDeleted]);

  return { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler };
};
