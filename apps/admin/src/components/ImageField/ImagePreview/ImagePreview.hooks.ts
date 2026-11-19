import { useCallback } from "react";
import { useDisclosure } from "@kalortech/shared-logic";
import { useQuery } from "@tanstack/react-query";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { useOverlayRows } from "~providers";
import { MEDIA_QUERY_KEYS, MEDIA_TABLE, getMediaById, getMediaPublicUrl } from "~services";
import type { Media } from "~services";

import { MEDIA_FOCAL_POINT_FIELD } from "./ImagePreview.constants";

// The live media row plus my draft edits (alt text, focus point), and the focus point dialog state.
export const useImagePreview = (mediaId: string) => {
  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(mediaId),
    queryFn: () => getMediaById(mediaId),
    refetchOnWindowFocus: false,
  });
  const [overlay] = useOverlayRows<Media>({
    liveRows: media === null ? [] : [media],
    tableName: MEDIA_TABLE,
    keyField: "id",
  });
  const row = overlay?.row ?? null;
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const { onChange: onFocalPointChange } = useAutosaveField<string | null>({
    tableName: MEDIA_TABLE,
    rowId: mediaId,
    field: MEDIA_FOCAL_POINT_FIELD,
    effectiveValue: row?.focalPoint ?? null,
    mode: AutosaveMode.Change,
  });

  const onFocusConfirmHandler = useCallback(
    (focalPoint: string) => {
      onFocalPointChange({ target: { value: focalPoint } });
      onCloseHandler();
    },
    [onFocalPointChange, onCloseHandler],
  );

  return {
    row,
    imageUrl: row === null ? null : getMediaPublicUrl(row.bucket, row.path),
    isFocusDialogOpen: isOpen,
    onFocusOpenHandler: onOpenHandler,
    onFocusCloseHandler: onCloseHandler,
    onFocusConfirmHandler,
  };
};
