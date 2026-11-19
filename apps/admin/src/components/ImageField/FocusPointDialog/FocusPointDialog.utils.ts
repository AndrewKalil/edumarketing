import { FOCUS_POINT_DEFAULT, FOCUS_POINT_PERCENT_PATTERN, PERCENT_MAX } from "./FocusPointDialog.constants";
import type { FocalPoint } from "./FocusPointDialog.types";

const clampPercent = (value: number): number => Math.min(PERCENT_MAX, Math.max(0, Math.round(value)));

// "40% 30%" is what media.focal_point stores; anything else (including null) means the centre.
export const parseFocalPoint = (value: string | null): FocalPoint => {
  const match = value === null ? null : FOCUS_POINT_PERCENT_PATTERN.exec(value);
  if (match === null) return FOCUS_POINT_DEFAULT;
  return { x: clampPercent(Number(match[1])), y: clampPercent(Number(match[2])) };
};

export const formatFocalPoint = (point: FocalPoint): string => `${point.x}% ${point.y}%`;

export const getFocalPointFromClick = (options: { rect: DOMRect; clientX: number; clientY: number }): FocalPoint => {
  const { rect, clientX, clientY } = options;
  return {
    x: clampPercent(((clientX - rect.left) / rect.width) * PERCENT_MAX),
    y: clampPercent(((clientY - rect.top) / rect.height) * PERCENT_MAX),
  };
};
