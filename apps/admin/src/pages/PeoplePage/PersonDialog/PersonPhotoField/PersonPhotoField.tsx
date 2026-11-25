import { ImageAspectRatio, ImageTileInput } from "~components";

import { PersonFocusField } from "../../PeoplePage.constants";
import { getPersonInputId } from "../../PeoplePage.utils";
import { PERSON_PHOTO_TILE_SUFFIX } from "./PersonPhotoField.constants";
import { usePersonPhotoField } from "./PersonPhotoField.hooks";
import type { PersonPhotoFieldProps } from "./PersonPhotoField.types";

// The photo is the control: hover it (or tap the camera on a phone) to add or change it, like a chat profile photo.
export const PersonPhotoField = (props: PersonPhotoFieldProps) => {
  const { person } = props;
  const { mediaId, initials, onChange } = usePersonPhotoField(props);

  return (
    <div id={getPersonInputId(person.id, PersonFocusField.Photo)}>
      <ImageTileInput
        id={getPersonInputId(person.id, PERSON_PHOTO_TILE_SUFFIX)}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Portrait}
        fallback={<span className="text-3xl font-semibold text-[color:var(--color-primary)]">{initials}</span>}
        onChange={onChange}
      />
    </div>
  );
};
