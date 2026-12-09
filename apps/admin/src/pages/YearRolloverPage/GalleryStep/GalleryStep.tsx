import { useCallback } from "react";
import { Button } from "antd";

import { CardSection } from "~components";

import { GALLERY_STEP_COPY, GalleryCarryChoice } from "./GalleryStep.constants";
import { GalleryStepRow } from "./GalleryStepRow";
import type { GalleryStepProps } from "./GalleryStep.types";

// Step: what happens to each photo of the closing year.
export const GalleryStep = (props: GalleryStepProps) => {
  const { photos, choices, currentYearLabel, onChoiceChange, onSetAll } = props;

  const onKeepAllHandler = useCallback(() => onSetAll(GalleryCarryChoice.Keep), [onSetAll]);
  const onLeaveAllHandler = useCallback(() => onSetAll(GalleryCarryChoice.LeaveBehind), [onSetAll]);

  return (
    <CardSection
      title={GALLERY_STEP_COPY.title}
      description={GALLERY_STEP_COPY.description(currentYearLabel ?? GALLERY_STEP_COPY.previousYear)}
    >
      <div className="flex gap-2">
        <Button onClick={onKeepAllHandler}>{GALLERY_STEP_COPY.keepAll}</Button>
        <Button onClick={onLeaveAllHandler}>{GALLERY_STEP_COPY.leaveAll}</Button>
      </div>
      <div className="flex flex-col">
        {photos.map((photo) => (
          <GalleryStepRow
            key={photo.id}
            photo={photo}
            choice={choices[photo.id] ?? GalleryCarryChoice.LeaveBehind}
            onChoiceChange={onChoiceChange}
          />
        ))}
      </div>
    </CardSection>
  );
};
