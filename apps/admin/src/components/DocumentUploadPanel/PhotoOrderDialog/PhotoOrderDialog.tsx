import { useCallback } from "react";
import { DragSortCardList } from "@kalortech/shared-components";
import { Button, Modal } from "antd";
import { FileText } from "lucide-react";

import { PHOTO_ORDER_COPY, PHOTO_ORDER_DIALOG_WIDTH } from "./PhotoOrderDialog.constants";
import { usePhotoOrder } from "./PhotoOrderDialog.hooks";
import { getPhotoCard } from "./PhotoOrderDialog.utils";
import type { PhotoOrderDialogProps, PhotoOrderItem } from "./PhotoOrderDialog.types";

const ICON_SIZE = 18;

// Shown before anything is created, so cancelling leaves no trace. Mounted only while a drop is waiting.
export const PhotoOrderDialog = (props: PhotoOrderDialogProps) => {
  const { pdfName, photos, onCombine, onKeepSeparate, onCancel } = props;
  const {
    items,
    isCombineDisabled,
    isKeepSeparateDisabled,
    onReorderHandler,
    onRemoveHandler,
    onMoveHandler,
    onCombineHandler,
    onKeepSeparateHandler,
  } = usePhotoOrder({
    photos,
    hasPdf: pdfName !== null,
    onCombine,
    onKeepSeparate,
  });
  const note = pdfName === null ? PHOTO_ORDER_COPY.needTwoPhotos : PHOTO_ORDER_COPY.needOnePhoto;
  const lastIndex = items.length - 1;

  const renderCard = useCallback(
    (item: PhotoOrderItem, index: number) => getPhotoCard({ item, index, lastIndex, onMove: onMoveHandler }),
    [lastIndex, onMoveHandler],
  );

  return (
    <Modal
      open
      title={PHOTO_ORDER_COPY.title}
      width={PHOTO_ORDER_DIALOG_WIDTH}
      destroyOnHidden
      onCancel={onCancel}
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          {isCombineDisabled && <span className="mr-auto text-sm text-[color:var(--color-muted)]">{note}</span>}
          <Button onClick={onCancel}>{PHOTO_ORDER_COPY.cancel}</Button>
          <Button disabled={isKeepSeparateDisabled} onClick={onKeepSeparateHandler}>
            {PHOTO_ORDER_COPY.keepSeparate}
          </Button>
          <Button type="primary" disabled={isCombineDisabled} onClick={onCombineHandler}>
            {PHOTO_ORDER_COPY.combine}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{PHOTO_ORDER_COPY.intro}</p>
        {pdfName !== null && (
          <div className="flex items-center gap-3 rounded-md border border-solid border-[color:var(--color-line)] px-3 py-2">
            <FileText size={ICON_SIZE} aria-hidden="true" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-medium">{pdfName}</span>
              <span className="text-sm text-[color:var(--color-muted)]">{PHOTO_ORDER_COPY.pdfRow}</span>
            </div>
          </div>
        )}
        <DragSortCardList items={items} renderCard={renderCard} onReorder={onReorderHandler} onDelete={onRemoveHandler} />
      </div>
    </Modal>
  );
};
