import { CardSection, ImageAspectRatio, ImageField } from "~components";
import { EVENTS_TABLE, EventField } from "~services";

import { PHOTO_CARD_COPY } from "./PhotoCard.constants";
import type { PhotoCardProps } from "./PhotoCard.types";

export const PhotoCard = (props: PhotoCardProps) => {
  const { event } = props;
  const { id, imageMediaId } = event;

  return (
    <CardSection title={PHOTO_CARD_COPY.title}>
      <ImageField
        label={PHOTO_CARD_COPY.imageLabel}
        tableName={EVENTS_TABLE}
        rowId={id}
        field={EventField.ImageMediaId}
        effectiveValue={imageMediaId}
        aspectRatio={ImageAspectRatio.Wide}
      />
    </CardSection>
  );
};
