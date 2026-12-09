import { useCallback, useMemo } from "react";
import { Modal } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useAutosaveRow, useCurrentSchool, usePermissions } from "~hooks";
import { ANNOUNCEMENTS_TABLE } from "~services";

import { COMPOSER_ACTIONS_COPY, DUPLICATE_SLUG_SUFFIX_LENGTH } from "./ComposerActions.constants";
import type { ComposerActionsProps } from "./ComposerActions.types";

// Archive and restore are for anyone who can edit; delete only for school admins, and only on archived or draft-made rows.
export const useComposerActions = (options: ComposerActionsProps) => {
  const { announcement, isNew } = options;
  const { id, title, subtitle, slug, bodyMd, linkUrl, imageMediaId, documentId, archivedAt } = announcement;
  const { archiveRow, restoreRow, deleteRow, createRow } = useAutosaveRow();
  const { can } = usePermissions();
  const { getSchoolPath } = useCurrentSchool();
  const navigate = useNavigate();
  const { search } = useLocation();
  const target = useMemo(() => ({ tableName: ANNOUNCEMENTS_TABLE, rowId: id }), [id]);
  const listPath = getSchoolPath(SchoolRoutePath.Announcements);

  const isArchived = archivedAt !== null;
  const canDelete = can.deleteContent();
  const isDeletable = archivedAt !== null || isNew;

  const onArchiveToggleHandler = useCallback(() => {
    if (isArchived) restoreRow(target);
    else archiveRow(target);
  }, [isArchived, archiveRow, restoreRow, target]);

  const onDuplicateHandler = useCallback(() => {
    const suffix = crypto.randomUUID().slice(0, DUPLICATE_SLUG_SUFFIX_LENGTH);
    const copyId = createRow({
      tableName: ANNOUNCEMENTS_TABLE,
      initialValues: {
        title: title === "" ? null : `${title} ${COMPOSER_ACTIONS_COPY.copySuffix}`,
        slug: slug === "" ? null : `${slug}-copy-${suffix}`,
        subtitle: subtitle === "" ? null : subtitle,
        bodyMd: bodyMd === "" ? null : bodyMd,
        publishAt: new Date().toISOString(),
        isPinned: false,
        linkUrl,
        imageMediaId,
        documentId,
      },
    });
    navigate({ pathname: `${listPath}/${copyId}`, search });
  }, [createRow, navigate, listPath, search, title, subtitle, slug, bodyMd, linkUrl, imageMediaId, documentId]);

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: COMPOSER_ACTIONS_COPY.confirmTitle,
      content: COMPOSER_ACTIONS_COPY.confirmContent,
      okText: COMPOSER_ACTIONS_COPY.confirmOk,
      cancelText: COMPOSER_ACTIONS_COPY.confirmCancel,
      okButtonProps: { danger: true },
      onOk: () => {
        deleteRow(target);
        navigate({ pathname: listPath, search });
      },
    });
  }, [deleteRow, target, navigate, listPath, search]);

  return { isArchived, canDelete, isDeletable, onArchiveToggleHandler, onDuplicateHandler, onDeleteHandler };
};
