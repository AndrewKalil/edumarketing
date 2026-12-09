import { useCallback } from "react";
import { useIsMobile } from "@kalortech/shared-logic";
import { Segmented, Select } from "antd";

import { GALLERY_STEP_COPY } from "../GalleryStep.constants";
import { GALLERY_STEP_CHOICE_OPTIONS } from "./GalleryStepRow.constants";
import { getPinNote } from "./GalleryStepRow.utils";
import type { GalleryCarryChoice } from "../GalleryStep.constants";
import type { GalleryStepRowProps } from "../GalleryStep.types";

// One photo and its three-way choice; below `md` the choice is a select so the row never scrolls sideways.
export const GalleryStepRow = (props: GalleryStepRowProps) => {
  const { photo, choice, onChoiceChange } = props;
  const { isMobile } = useIsMobile();
  const name = photo.name?.trim() || GALLERY_STEP_COPY.untitled;
  const note = getPinNote({ isPinned: photo.isPinned, choice });

  const onChangeHandler = useCallback(
    (value: string | number) => onChoiceChange(photo.id, value as GalleryCarryChoice),
    [onChoiceChange, photo.id],
  );

  return (
    <div className="flex flex-col gap-2 border-0 border-b border-solid border-[color:var(--color-row-line)] px-1 py-2 md:flex-row md:items-center md:gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className="h-12 w-16 shrink-0 overflow-hidden rounded-md bg-[color:var(--color-tint-2)]">
          {photo.thumbnailUrl && <img src={photo.thumbnailUrl} alt="" className="h-full w-full object-cover" />}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm text-[color:var(--color-ink)]">{name}</span>
          <span className="truncate text-sm text-[color:var(--color-muted)]">
            {photo.categoryName ?? GALLERY_STEP_COPY.uncategorised}
          </span>
          {note && <span className="text-sm text-[color:var(--color-muted)]">{note}</span>}
        </span>
      </div>
      {isMobile ? (
        <Select
          aria-label={GALLERY_STEP_COPY.choiceLabel(name)}
          value={choice}
          options={GALLERY_STEP_CHOICE_OPTIONS}
          onChange={onChangeHandler}
        />
      ) : (
        <Segmented
          aria-label={GALLERY_STEP_COPY.choiceLabel(name)}
          value={choice}
          options={GALLERY_STEP_CHOICE_OPTIONS}
          onChange={onChangeHandler}
        />
      )}
    </div>
  );
};
