import { FormControlLabel } from "@kalortech/shared-components";

import { ImageAspectRatio, ImageTileInput } from "~components";

import { ACHIEVEMENT_DIALOG_COPY, ACHIEVEMENT_PHOTO_TILE_SUFFIX } from "../AchievementDialog.constants";
import { useAchievementPhotoField } from "./AchievementPhotoField.hooks";
import type { AchievementPhotoFieldProps } from "./AchievementPhotoField.types";

// The photo is the control. A description (alt text) is required on upload: the website shows this photo as a highlight.
export const AchievementPhotoField = (props: AchievementPhotoFieldProps) => {
  const { achievement } = props;
  const { mediaId, onChange } = useAchievementPhotoField(props);
  const tileId = `achievement-${achievement.id}-${ACHIEVEMENT_PHOTO_TILE_SUFFIX}`;

  return (
    <FormControlLabel label={ACHIEVEMENT_DIALOG_COPY.photoLabel} name={tileId} layout="vertical">
      <ImageTileInput
        id={tileId}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Wide}
        fallback={null}
        onChange={onChange}
      />
    </FormControlLabel>
  );
};
