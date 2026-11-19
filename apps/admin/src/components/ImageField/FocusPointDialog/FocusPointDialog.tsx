import { Modal } from "antd";

import { FOCUS_POINT_COPY, FOCUS_POINT_CROPS } from "./FocusPointDialog.constants";
import { useFocusPointDialog } from "./FocusPointDialog.hooks";
import type { FocusPointDialogProps } from "./FocusPointDialog.types";

export const FocusPointDialog = (props: FocusPointDialogProps) => {
  const { isOpen, imageUrl, focalPoint, onConfirm, onCancel } = props;
  const { objectPosition, point, onImageClickHandler, onOkHandler } = useFocusPointDialog({
    focalPoint,
    isOpen,
    onConfirm,
  });

  return (
    <Modal
      open={isOpen}
      title={FOCUS_POINT_COPY.title}
      okText={FOCUS_POINT_COPY.confirm}
      cancelText={FOCUS_POINT_COPY.cancel}
      onOk={onOkHandler}
      onCancel={onCancel}
      destroyOnHidden
    >
      <p>{FOCUS_POINT_COPY.help}</p>
      <div className="relative">
        <img
          src={imageUrl}
          alt=""
          className="w-full cursor-crosshair rounded-lg"
          data-testid="focus-point-image"
          onClick={onImageClickHandler}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black/40"
          style={{ left: `${point.x}%`, top: `${point.y}%` }}
        />
      </div>
      <p className="mt-3 text-sm">{FOCUS_POINT_COPY.previewLabel}</p>
      <div className="flex gap-2">
        {FOCUS_POINT_CROPS.map((crop) => (
          <img
            key={crop.label}
            src={imageUrl}
            alt=""
            className="h-24 rounded object-cover"
            style={{ aspectRatio: crop.aspectRatio, objectPosition }}
          />
        ))}
      </div>
    </Modal>
  );
};
