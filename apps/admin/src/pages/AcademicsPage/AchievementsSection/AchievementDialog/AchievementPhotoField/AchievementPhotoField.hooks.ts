import { useImageField } from "~components";
import { ACHIEVEMENTS_TABLE, AchievementField } from "~services";

import type { AchievementPhotoFieldProps } from "./AchievementPhotoField.types";

export const useAchievementPhotoField = (props: AchievementPhotoFieldProps) => {
  const { achievement } = props;
  const { mediaId, onChange } = useImageField({
    tableName: ACHIEVEMENTS_TABLE,
    rowId: achievement.id,
    field: AchievementField.ImageMediaId,
    effectiveValue: achievement.imageMediaId,
  });

  return { mediaId, onChange };
};
