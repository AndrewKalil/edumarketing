import { useCallback, useMemo } from "react";
import { Modal } from "antd";
import { useNavigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useAutosaveRow, useCurrentSchool, usePermissions } from "~hooks";
import { EVENTS_TABLE } from "~services";

import { EVENT_ACTIONS_COPY } from "./EventActions.constants";
import type { EventActionsProps } from "./EventActions.types";

// Archive and restore are for anyone who can edit; delete only for school admins, and only on archived or draft-made rows.
export const useEventActions = (options: EventActionsProps) => {
  const { event, isNew } = options;
  const { id, title, startsAt, endsAt, isAllDay, place, category, descriptionMd, imageMediaId, isHidden, archivedAt } =
    event;
  const { archiveRow, restoreRow, deleteRow, createRow } = useAutosaveRow();
  const { can } = usePermissions();
  const { getSchoolPath } = useCurrentSchool();
  const navigate = useNavigate();
  const target = useMemo(() => ({ tableName: EVENTS_TABLE, rowId: id }), [id]);
  const listPath = getSchoolPath(SchoolRoutePath.Events);

  const isArchived = archivedAt !== null;
  const canDelete = can.deleteContent();
  const isDeletable = archivedAt !== null || isNew;

  const onArchiveToggleHandler = useCallback(() => {
    if (isArchived) restoreRow(target);
    else archiveRow(target);
  }, [isArchived, archiveRow, restoreRow, target]);

  // A copy is a new row in the draft with the same values; "(copy)" tells the two apart in the list.
  const onDuplicateHandler = useCallback(() => {
    const copyId = createRow({
      tableName: EVENTS_TABLE,
      initialValues: {
        title: `${title} ${EVENT_ACTIONS_COPY.copySuffix}`,
        startsAt,
        endsAt,
        isAllDay,
        place,
        category,
        descriptionMd,
        imageMediaId,
        isHidden,
      },
    });
    navigate(`${listPath}/${copyId}`);
  }, [createRow, navigate, listPath, title, startsAt, endsAt, isAllDay, place, category, descriptionMd, imageMediaId, isHidden]);

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: EVENT_ACTIONS_COPY.confirmTitle,
      content: EVENT_ACTIONS_COPY.confirmContent,
      okText: EVENT_ACTIONS_COPY.confirmOk,
      cancelText: EVENT_ACTIONS_COPY.confirmCancel,
      okButtonProps: { danger: true },
      onOk: () => {
        deleteRow(target);
        navigate(listPath);
      },
    });
  }, [deleteRow, target, navigate, listPath]);

  return { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler };
};
