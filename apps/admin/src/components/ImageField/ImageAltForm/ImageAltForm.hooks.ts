import { useFormik } from "@kalortech/shared-logic";

import { IMAGE_ALT_FORM_INITIAL_VALUES, IMAGE_ALT_FORM_SCHEMA } from "./ImageAltForm.constants";
import type { UseImageAltFormOptions } from "./ImageAltForm.types";

export const useImageAltForm = (options: UseImageAltFormOptions) => {
  const { onConfirm } = options;

  return useFormik({
    initialValues: IMAGE_ALT_FORM_INITIAL_VALUES,
    validationSchema: IMAGE_ALT_FORM_SCHEMA,
    onSubmit: async (formValues) => {
      await onConfirm({ altText: formValues.altText, isDecorative: formValues.isDecorative });
    },
  });
};
