import { useCallback } from "react";

import { useCurrentSchool, useImageUpload } from "~hooks";

import type { ImageInputProps } from "./ImageInput.types";

// Upload state machine; a confirmed upload or a removal is reported through onChange.
export const useImageInput = (props: Pick<ImageInputProps, "onChange">) => {
  const { onChange } = props;
  const { school } = useCurrentSchool();

  const onConfirmedHandler = useCallback(
    (confirmedMediaId: string) => onChange({ target: { value: confirmedMediaId } }),
    [onChange],
  );
  const onRemoveHandler = useCallback(() => onChange({ target: { value: null } }), [onChange]);

  const upload = useImageUpload({ schoolId: school?.id ?? "", onConfirmed: onConfirmedHandler });

  return { upload, onRemoveHandler };
};
