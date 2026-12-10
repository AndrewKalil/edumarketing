import { ImageAspectRatio, ImageField, ImageInputVariant } from "~components";
import { ACHIEVEMENTS_TABLE, AchievementField } from "~services";

import { ACHIEVEMENT_DIALOG_COPY } from "../AchievementDialog.constants";
import type { AchievementPhotoFieldProps } from "./AchievementPhotoField.types";

// A description (alt text) is required on upload: the website shows this photo as a highlight. Remove clears it.
export const AchievementPhotoField = (props: AchievementPhotoFieldProps) => {
  const { achievement } = props;

  return (
    <ImageField
      label={ACHIEVEMENT_DIALOG_COPY.photoLabel}
      tableName={ACHIEVEMENTS_TABLE}
      rowId={achievement.id}
      field={AchievementField.ImageMediaId}
      inputId={`achievement-${achievement.id}-photo`}
      effectiveValue={achievement.imageMediaId}
      aspectRatio={ImageAspectRatio.Wide}
      variant={ImageInputVariant.Compact}
    />
  );
};
