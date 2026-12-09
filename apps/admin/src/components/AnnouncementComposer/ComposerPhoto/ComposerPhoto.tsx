import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { ImageAspectRatio, ImageField } from "../../ImageField";
import { COMPOSER_PHOTO_COPY } from "./ComposerPhoto.constants";
import type { ComposerPhotoProps } from "./ComposerPhoto.types";

// Dropzone, then the photo with its alt text, Replace and Remove.
export const ComposerPhoto = (props: ComposerPhotoProps) => {
  const { announcement } = props;
  const { id, imageMediaId } = announcement;

  return (
    <ImageField
      label={COMPOSER_PHOTO_COPY.label}
      tableName={ANNOUNCEMENTS_TABLE}
      rowId={id}
      field={AnnouncementField.ImageMediaId}
      effectiveValue={imageMediaId}
      aspectRatio={ImageAspectRatio.Wide}
    />
  );
};
