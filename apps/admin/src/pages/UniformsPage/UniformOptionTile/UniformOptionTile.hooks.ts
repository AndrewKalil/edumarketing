import { useCallback } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useQuery } from "@tanstack/react-query";
import type { CSSProperties } from "react";

import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import { hasMissingDescription } from "../UniformsPage.utils";
import type { UniformOptionTileProps } from "./UniformOptionTile.types";

export const useUniformOptionTile = (props: UniformOptionTileProps) => {
  const { option, onSelect, onDelete } = props;
  const { id, imageMediaId } = option;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(imageMediaId ?? ""),
    queryFn: () => (imageMediaId === null ? null : getMediaById(imageMediaId)),
    enabled: imageMediaId !== null,
    refetchOnWindowFocus: false,
  });

  const onSelectHandler = useCallback(() => onSelect(id), [onSelect, id]);
  const onDeleteHandler = useCallback(() => onDelete(id), [onDelete, id]);

  const style: CSSProperties = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.6 : 1 };

  return {
    imageUrl: media === null ? null : getMediaPublicUrl(media.bucket, media.path),
    isMissingDescription: hasMissingDescription(media),
    style,
    setNodeRef,
    setActivatorNodeRef,
    dragAttributes: attributes,
    dragListeners: listeners,
    onSelectHandler,
    onDeleteHandler,
  };
};
