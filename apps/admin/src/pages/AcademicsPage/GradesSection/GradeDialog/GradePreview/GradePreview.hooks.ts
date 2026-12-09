import { useImageField } from "~components";
import { GRADES_TABLE, GradeField } from "~services";

import type { GradePreviewProps } from "./GradePreview.types";

export const useGradePreview = (props: GradePreviewProps) => {
  const { grade } = props;
  return useImageField({
    tableName: GRADES_TABLE,
    rowId: grade.id,
    field: GradeField.ImageMediaId,
    effectiveValue: grade.imageMediaId,
  });
};
