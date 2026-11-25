import { useImageField } from "~components";
import { PEOPLE_TABLE, PersonField } from "~services";

import { getInitials } from "../../PeoplePage.utils";
import type { PersonPhotoFieldProps } from "./PersonPhotoField.types";

export const usePersonPhotoField = (props: PersonPhotoFieldProps) => {
  const { person } = props;
  const { mediaId, onChange } = useImageField({
    tableName: PEOPLE_TABLE,
    rowId: person.id,
    field: PersonField.ImageMediaId,
    effectiveValue: person.imageMediaId,
  });

  return { mediaId, initials: getInitials(person.fullName), onChange };
};
