import { Button } from "antd";

import { ImageAltTextField } from "~components";

import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { usePersonPhotoDetails } from "./PersonPhotoDetails.hooks";
import type { PersonPhotoDetailsProps } from "./PersonPhotoDetails.types";

// What goes with a saved photo: its description for screen readers, and a way to take it off.
export const PersonPhotoDetails = (props: PersonPhotoDetailsProps) => {
  const { mediaId, onRemoveHandler } = usePersonPhotoDetails(props);

  if (mediaId === null) return null;

  return (
    <div className="flex flex-col gap-2">
      <ImageAltTextField mediaId={mediaId} />
      <Button danger type="link" size="small" className="self-start px-0" onClick={onRemoveHandler}>
        {PERSON_DIALOG_COPY.removePhoto}
      </Button>
    </div>
  );
};
