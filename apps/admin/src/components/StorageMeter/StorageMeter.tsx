import { formatBytes, getStorageLevel } from "~utils";

import { FULL_PERCENT, STORAGE_LEVEL_COLORS, STORAGE_METER_COPY } from "./StorageMeter.constants";
import { StorageSegmentBar } from "./StorageSegmentBar";
import type { StorageMeterProps } from "./StorageMeter.types";

// What fills the school's storage, split by document type. Clicking a segment filters the list to that type.
// Compact: one line of text above a thin bar; it scrolls away with the page.
export const StorageMeter = (props: StorageMeterProps) => {
  const { bytesUsed, bytesLimit, segments, activeType, onSegmentSelect } = props;
  const percent = bytesLimit > 0 ? Math.round((bytesUsed / bytesLimit) * FULL_PERCENT) : 0;
  const level = getStorageLevel(percent);
  const levelMessage = STORAGE_METER_COPY.levelMessages[level];

  return (
    <section
      className="flex flex-col gap-1.5 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] px-4 py-3"
      style={{ ["--meter-color" as string]: STORAGE_LEVEL_COLORS[level] }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm">
        <span>
          <span className="font-semibold text-[color:var(--color-primary)]">{STORAGE_METER_COPY.title}</span>
          <span className="ml-2 text-[color:var(--color-muted)]">
            Using {formatBytes(bytesUsed)} of {formatBytes(bytesLimit)}
          </span>
        </span>
        {levelMessage !== "" && (
          <span className="text-[color:var(--meter-color)]">
            {percent}% full. {levelMessage}
          </span>
        )}
      </div>
      <div
        role="meter"
        aria-label={STORAGE_METER_COPY.meterLabel}
        aria-valuemin={0}
        aria-valuemax={FULL_PERCENT}
        aria-valuenow={Math.min(percent, FULL_PERCENT)}
        aria-valuetext={`${percent}% full`}
        className="flex h-2 w-full gap-px overflow-hidden rounded-full bg-[color:var(--color-tint-2)]"
      >
        {segments.map((segment, index) => (
          <StorageSegmentBar
            key={segment.type ?? "photos"}
            segment={segment}
            bytesLimit={bytesLimit}
            index={index}
            isActive={segment.type !== null && segment.type === activeType}
            onSelect={onSegmentSelect}
          />
        ))}
      </div>
    </section>
  );
};
