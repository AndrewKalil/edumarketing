import { useCallback, useState } from "react";
import type { MouseEvent } from "react";

import { formatFocalPoint, getFocalPointFromClick, parseFocalPoint } from "./FocusPointDialog.utils";
import type { FocalPoint, UseFocusPointDialogOptions } from "./FocusPointDialog.types";

export const useFocusPointDialog = (options: UseFocusPointDialogOptions) => {
  const { focalPoint, isOpen, onConfirm } = options;
  const [point, setPoint] = useState<FocalPoint>(() => parseFocalPoint(focalPoint));
  const [wasOpen, setWasOpen] = useState(isOpen);

  // Start from the saved point each time the dialog opens.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) setPoint(parseFocalPoint(focalPoint));
  }

  const onImageClickHandler = useCallback((event: MouseEvent<HTMLImageElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPoint(getFocalPointFromClick({ rect, clientX: event.clientX, clientY: event.clientY }));
  }, []);

  const onOkHandler = useCallback(() => onConfirm(formatFocalPoint(point)), [onConfirm, point]);

  return { objectPosition: formatFocalPoint(point), point, onImageClickHandler, onOkHandler };
};
