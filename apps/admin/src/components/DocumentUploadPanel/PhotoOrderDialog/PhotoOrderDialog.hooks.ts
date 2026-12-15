import { useCallback, useState } from "react";

import { MIN_PHOTOS_WITHOUT_PDF, MIN_PHOTOS_WITH_PDF } from "./PhotoOrderDialog.constants";
import type { MovePhotoOptions } from "../PhotoOrderCard/PhotoOrderCard.types";
import type { PhotoOrderItem, UsePhotoOrderOptions } from "./PhotoOrderDialog.types";

export const usePhotoOrder = (options: UsePhotoOrderOptions) => {
  const { photos, hasPdf, onCombine, onKeepSeparate } = options;
  const [items, setItems] = useState<PhotoOrderItem[]>(() => photos.map((file) => ({ id: crypto.randomUUID(), file })));
  const minimum = hasPdf ? MIN_PHOTOS_WITH_PDF : MIN_PHOTOS_WITHOUT_PDF;

  const onReorderHandler = useCallback((reordered: PhotoOrderItem[]) => setItems(reordered), []);

  const onRemoveHandler = useCallback((id: string) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  }, []);

  const onMoveHandler = useCallback((options: MovePhotoOptions) => {
    const { id, direction } = options;
    setItems((previous) => {
      const from = previous.findIndex((item) => item.id === id);
      const to = from + direction;
      if (from < 0 || to < 0 || to >= previous.length) return previous;
      const next = [...previous];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  }, []);

  const onCombineHandler = useCallback(() => onCombine(items.map((item) => item.file)), [items, onCombine]);
  const onKeepSeparateHandler = useCallback(() => onKeepSeparate(items.map((item) => item.file)), [items, onKeepSeparate]);

  return {
    items,
    isCombineDisabled: items.length < minimum,
    isKeepSeparateDisabled: items.length === 0,
    onReorderHandler,
    onRemoveHandler,
    onMoveHandler,
    onCombineHandler,
    onKeepSeparateHandler,
  };
};
