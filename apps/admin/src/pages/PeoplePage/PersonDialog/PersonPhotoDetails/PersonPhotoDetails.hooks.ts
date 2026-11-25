import { useCallback } from "react";

import { useImageField } from "~components";
import { PEOPLE_TABLE, PersonField } from "~services";

import type { PersonPhotoDetailsProps } from "./PersonPhotoDetails.types";

export const usePersonPhotoDetails = (props: PersonPhotoDetailsProps) => {
  const { person } = props;
  const { mediaId, onChange } = useImageField({
    tableName: PEOPLE_TABLE,
    rowId: person.id,
    field: PersonField.ImageMediaId,
    effectiveValue: person.imageMediaId,
  });

  const onRemoveHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  return { mediaId, onRemoveHandler };
};
