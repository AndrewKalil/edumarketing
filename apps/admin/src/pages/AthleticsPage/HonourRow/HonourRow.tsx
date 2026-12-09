import { Button, Tooltip } from "antd";
import { Archive } from "lucide-react";

import { HonourField } from "~services";

import { ATHLETICS_PAGE_COPY, ATHLETICS_SMALL_ICON_SIZE } from "../AthleticsPage.constants";
import { HonourTextInput } from "../HonourTextInput";
import { useHonourRow } from "./HonourRow.hooks";
import type { HonourRowProps } from "./HonourRow.types";

// One honour, edited in place: year, then what was achieved. Both autosave on blur.
export const HonourRow = (props: HonourRowProps) => {
  const { honour } = props;
  const { onArchiveHandler } = useHonourRow(props);

  return (
    <div className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-lg border-0 border-b border-solid border-[color:var(--color-row-line)] bg-[color:var(--color-white)] px-3 py-2.5 transition-colors duration-100 hover:bg-[color:var(--color-tint-2)] motion-reduce:transition-none">
      <HonourTextInput
        className="w-24 shrink-0"
        honourId={honour.id}
        field={HonourField.YearLabel}
        effectiveValue={honour.yearLabel}
        label={ATHLETICS_PAGE_COPY.yearLabel}
        placeholder={ATHLETICS_PAGE_COPY.yearPlaceholder}
      />
      <HonourTextInput
        className="min-w-0 flex-1 basis-56"
        honourId={honour.id}
        field={HonourField.Title}
        effectiveValue={honour.title}
        label={ATHLETICS_PAGE_COPY.honourTitleLabel}
        placeholder={ATHLETICS_PAGE_COPY.titlePlaceholder}
      />
      <div className="flex items-center gap-2">
        {honour.needsConfirming && (
          <span className="rounded-full border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-warning)]">
            {ATHLETICS_PAGE_COPY.needsConfirming}
          </span>
        )}
        <Tooltip title={ATHLETICS_PAGE_COPY.archive}>
          <Button
            type="text"
            aria-label={`${ATHLETICS_PAGE_COPY.archive} ${honour.title || ATHLETICS_PAGE_COPY.untitledHonour}`}
            icon={<Archive size={ATHLETICS_SMALL_ICON_SIZE} aria-hidden="true" />}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      </div>
    </div>
  );
};
