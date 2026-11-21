import { useCallback } from "react";
import { Tooltip } from "antd";
import cn from "classnames";

import { DOCUMENT_TYPE_LABELS } from "~services";
import { formatBytes } from "~utils";

import {
  FULL_PERCENT,
  SEGMENT_OPACITY_FLOOR,
  SEGMENT_OPACITY_START,
  SEGMENT_OPACITY_STEP,
  STORAGE_METER_COPY,
} from "../StorageMeter.constants";
import type { StorageSegmentBarProps } from "../StorageMeter.types";

// One slice of the bar. A document type is a button that filters the list; photos are not clickable.
export const StorageSegmentBar = (props: StorageSegmentBarProps) => {
  const { segment, bytesLimit, index, isActive, onSelect } = props;
  const { type, bytes } = segment;
  const label = `${type === null ? STORAGE_METER_COPY.photosLabel : DOCUMENT_TYPE_LABELS[type]}, ${formatBytes(bytes)}`;
  const opacity = Math.max(SEGMENT_OPACITY_START - index * SEGMENT_OPACITY_STEP, SEGMENT_OPACITY_FLOOR);
  const style = {
    width: `${(bytes / bytesLimit) * FULL_PERCENT}%`,
    backgroundColor: `color-mix(in srgb, var(--meter-color) ${opacity}%, transparent)`,
  };

  const onSelectHandler = useCallback(() => {
    if (type !== null) onSelect(type);
  }, [type, onSelect]);

  if (type === null) {
    return (
      <Tooltip title={label}>
        <div className="h-full min-w-1" style={style} />
      </Tooltip>
    );
  }

  return (
    <Tooltip title={label}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={isActive}
        className={cn(
          "h-full min-w-1 cursor-pointer border-0 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-ink)]",
          isActive && "outline outline-2 -outline-offset-2 outline-[color:var(--color-ink)]",
        )}
        style={style}
        onClick={onSelectHandler}
      />
    </Tooltip>
  );
};
