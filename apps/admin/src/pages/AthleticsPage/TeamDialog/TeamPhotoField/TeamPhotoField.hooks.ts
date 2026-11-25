import { useImageField } from "~components";
import { TEAMS_TABLE, TeamField } from "~services";

import type { TeamPhotoFieldProps } from "./TeamPhotoField.types";

export const useTeamPhotoField = (props: TeamPhotoFieldProps) => {
  const { team } = props;
  const { mediaId, onChange } = useImageField({
    tableName: TEAMS_TABLE,
    rowId: team.id,
    field: TeamField.ImageMediaId,
    effectiveValue: team.imageMediaId,
  });

  return { mediaId, onChange };
};
