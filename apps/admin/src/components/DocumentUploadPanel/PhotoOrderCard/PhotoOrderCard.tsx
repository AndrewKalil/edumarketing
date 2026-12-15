import { useCallback } from "react";
import { Button } from "antd";
import { ChevronDown, ChevronUp } from "lucide-react";

import { PHOTO_ARROW_ICON_SIZE, PHOTO_CARD_COPY, PHOTO_THUMBNAIL_SIZE } from "./PhotoOrderCard.constants";
import { usePhotoPreview } from "./PhotoOrderCard.hooks";
import type { PhotoOrderCardProps } from "./PhotoOrderCard.types";

export const PhotoOrderCard = (props: PhotoOrderCardProps) => {
  const { id, file, isFirst, isLast, onMove } = props;
  const previewUrl = usePhotoPreview(file);

  const onMoveUpHandler = useCallback(() => onMove({ id, direction: -1 }), [id, onMove]);
  const onMoveDownHandler = useCallback(() => onMove({ id, direction: 1 }), [id, onMove]);

  return (
    <div className="flex items-center gap-3">
      {previewUrl && (
        <img
          alt=""
          className="shrink-0 rounded object-cover"
          height={PHOTO_THUMBNAIL_SIZE}
          src={previewUrl}
          width={PHOTO_THUMBNAIL_SIZE}
        />
      )}
      <span className="min-w-0 flex-1 truncate" title={file.name}>
        {file.name}
      </span>
      <Button
        aria-label={PHOTO_CARD_COPY.moveUp}
        disabled={isFirst}
        icon={<ChevronUp size={PHOTO_ARROW_ICON_SIZE} />}
        size="small"
        type="text"
        onClick={onMoveUpHandler}
      />
      <Button
        aria-label={PHOTO_CARD_COPY.moveDown}
        disabled={isLast}
        icon={<ChevronDown size={PHOTO_ARROW_ICON_SIZE} />}
        size="small"
        type="text"
        onClick={onMoveDownHandler}
      />
    </div>
  );
};
