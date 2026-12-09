import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Modal } from "antd";

import { useAutosaveRow, usePermissions, useSetWelcome } from "~hooks";
import { useOverlayRows } from "~providers";
import { ANNOUNCEMENTS_TABLE, MEDIA_QUERY_KEYS, MEDIA_TABLE, getMediaById, getMediaPublicUrl } from "~services";
import type { Media } from "~services";

import { POST_CARD_COPY } from "./PostCard.constants";
import type { PostCardProps, PostPhoto } from "./PostCard.types";

// The post's photo (live row plus my draft edits), and the card's open, archive and delete handlers.
export const usePostCard = (options: PostCardProps) => {
  const { entry, currentWelcome, onOpen } = options;
  const { announcement, isNew } = entry;
  const { id, imageMediaId, archivedAt, isWelcome } = announcement;
  const { archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { onSetWelcomeHandler } = useSetWelcome();
  const { can } = usePermissions();
  const target = useMemo(() => ({ tableName: ANNOUNCEMENTS_TABLE, rowId: id }), [id]);

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(imageMediaId ?? ""),
    queryFn: () => getMediaById(imageMediaId ?? ""),
    enabled: imageMediaId !== null,
    refetchOnWindowFocus: false,
  });
  const [overlay] = useOverlayRows<Media>({
    liveRows: media === null ? [] : [media],
    tableName: MEDIA_TABLE,
    keyField: "id",
  });
  const row = imageMediaId === null ? null : (overlay?.row ?? null);

  const photo = useMemo<PostPhoto | null>(() => {
    if (imageMediaId === null) return null;
    return {
      imageUrl: row === null ? null : getMediaPublicUrl(row.bucket, row.path),
      altText: row?.altText ?? "",
      isDecorative: row?.isDecorative ?? false,
      focalPoint: row?.focalPoint ?? null,
      needsDescription: row !== null && row.altPending && !row.isDecorative && (row.altText ?? "") === "",
    };
  }, [imageMediaId, row]);

  const isArchived = archivedAt !== null;
  const canDelete = isNew && can.deleteContent();

  const onOpenHandler = useCallback(() => onOpen(id), [onOpen, id]);

  const onArchiveToggleHandler = useCallback(() => {
    if (isArchived) restoreRow(target);
    else archiveRow(target);
  }, [isArchived, archiveRow, restoreRow, target]);

  const onWelcomeToggleHandler = useCallback(
    () => onSetWelcomeHandler({ announcementId: id, isWelcome: !isWelcome, current: currentWelcome }),
    [onSetWelcomeHandler, id, isWelcome, currentWelcome],
  );

  const onDeleteHandler = useCallback(() => {
    Modal.confirm({
      title: POST_CARD_COPY.confirmTitle,
      content: POST_CARD_COPY.confirmContent,
      okText: POST_CARD_COPY.confirmOk,
      cancelText: POST_CARD_COPY.confirmCancel,
      okButtonProps: { danger: true },
      onOk: () => deleteRow(target),
    });
  }, [deleteRow, target]);

  return { photo, isArchived, canDelete, onOpenHandler, onArchiveToggleHandler, onWelcomeToggleHandler, onDeleteHandler };
};
