import { useCallback, useMemo } from "react";
import { Modal } from "antd";
import { useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";

import { SchoolRoutePath } from "~constants";
import { useAutosaveRow, usePermissions } from "~hooks";
import { ANNOUNCEMENTS_TABLE } from "~services";

import {
  ANNOUNCEMENT_ACTIONS_COPY,
  AnnouncementAction,
  DUPLICATE_SLUG_SUFFIX_LENGTH,
} from "./AnnouncementActions.constants";
import { getAnnouncementMenuItems } from "./AnnouncementActions.utils";
import type { AnnouncementActionsProps } from "./AnnouncementActions.types";

// Archive and restore are for anyone who can edit; delete only for school admins, and only on archived or draft-made rows.
export const useAnnouncementActions = (options: AnnouncementActionsProps) => {
  const { announcement, isNew } = options;
  const { id, title, slug, bodyMd, linkUrl, imageMediaId, documentId, archivedAt } = announcement;
  const { archiveRow, restoreRow, deleteRow, createRow } = useAutosaveRow();
  const { can } = usePermissions();
  const navigate = useNavigate();
  const target = useMemo(() => ({ tableName: ANNOUNCEMENTS_TABLE, rowId: id }), [id]);
  const listPath = `../${SchoolRoutePath.Announcements}`;

  const menuItems = useMemo(
    () =>
      getAnnouncementMenuItems({
        isArchived: archivedAt !== null,
        canDelete: can.deleteContent(),
        isDeletable: archivedAt !== null || isNew,
      }),
    [archivedAt, isNew, can],
  );

  const onDuplicateHandler = useCallback(() => {
    const suffix = crypto.randomUUID().slice(0, DUPLICATE_SLUG_SUFFIX_LENGTH);
    const copyId = createRow({
      tableName: ANNOUNCEMENTS_TABLE,
      initialValues: {
        title: `${title} ${ANNOUNCEMENT_ACTIONS_COPY.copySuffix}`,
        slug: `${slug}-copy-${suffix}`,
        bodyMd,
        publishAt: new Date().toISOString(),
        isPinned: false,
        linkUrl,
        imageMediaId,
        documentId,
      },
    });
    navigate(`${listPath}/${copyId}`);
  }, [createRow, navigate, listPath, title, slug, bodyMd, linkUrl, imageMediaId, documentId]);

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: ANNOUNCEMENT_ACTIONS_COPY.confirmTitle,
      content: ANNOUNCEMENT_ACTIONS_COPY.confirmContent,
      okText: ANNOUNCEMENT_ACTIONS_COPY.confirmOk,
      cancelText: ANNOUNCEMENT_ACTIONS_COPY.confirmCancel,
      okButtonProps: { danger: true },
      onOk: () => {
        deleteRow(target);
        navigate(listPath);
      },
    });
  }, [deleteRow, target, navigate, listPath]);

  const onMenuClickHandler = useCallback<NonNullable<MenuProps["onClick"]>>(
    (info) => {
      if (info.key === `${AnnouncementAction.Archive}`) archiveRow(target);
      if (info.key === `${AnnouncementAction.Restore}`) restoreRow(target);
      if (info.key === `${AnnouncementAction.Duplicate}`) onDuplicateHandler();
      if (info.key === `${AnnouncementAction.Delete}`) onDeleteHandler();
    },
    [archiveRow, restoreRow, target, onDuplicateHandler, onDeleteHandler],
  );

  return { menuItems, onMenuClickHandler };
};
