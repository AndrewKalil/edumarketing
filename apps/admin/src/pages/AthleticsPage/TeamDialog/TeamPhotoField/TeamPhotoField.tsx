import { ImageAspectRatio, ImageTileInput } from "~components";

import { TeamFocusField } from "../../AthleticsPage.constants";
import { getTeamFocusId, getTeamInputId } from "../../AthleticsPage.utils";
import { TEAM_PHOTO_TILE_SUFFIX } from "./TeamPhotoField.constants";
import { useTeamPhotoField } from "./TeamPhotoField.hooks";
import type { TeamPhotoFieldProps } from "./TeamPhotoField.types";

// The photo is the control: hover it (or tap the camera on a phone) to add or change it, like a person's photo.
// Team photos are decorative by default, so no description is required unless someone turns that off.
export const TeamPhotoField = (props: TeamPhotoFieldProps) => {
  const { team } = props;
  const { mediaId, onChange } = useTeamPhotoField(props);

  return (
    <div id={getTeamFocusId(team.id, TeamFocusField.Photo)}>
      <ImageTileInput
        id={getTeamInputId(team.id, TEAM_PHOTO_TILE_SUFFIX)}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Wide}
        allowDecorative
        fallback={null}
        onChange={onChange}
      />
    </div>
  );
};
