import { useCallback } from "react";
import { useFormik } from "@kalortech/shared-logic";

import { SECTION_EDITOR_ROLE } from "~services";

import { INVITE_FORM_INITIAL_VALUES, INVITE_FORM_SCHEMA } from "./InviteDialog.constants";
import type { InviteDialogProps } from "./InviteDialog.types";

export const useInviteDialog = (props: InviteDialogProps) => {
  const { schoolId, onInvite, onClose } = props;

  const { values, errors, onChange, submitForm, isSubmitting, resetForm, setFieldError } = useFormik({
    initialValues: INVITE_FORM_INITIAL_VALUES,
    validationSchema: INVITE_FORM_SCHEMA,
    onSubmit: async (formValues) => {
      if (!schoolId) return;
      const { email, fullName, role, sections } = formValues;
      try {
        await onInvite({
          schoolId,
          email: email.trim(),
          fullName: fullName.trim() || undefined,
          role,
          sections: role === SECTION_EDITOR_ROLE ? sections : [],
        });
        resetForm();
        onClose();
      } catch (error) {
        // Server rules (already invited, already a member) belong next to the email they are about.
        setFieldError("email", error instanceof Error ? error.message : undefined);
      }
    },
  });

  const onSubmitHandler = useCallback(() => void submitForm(), [submitForm]);

  const onCancelHandler = useCallback(() => {
    resetForm();
    onClose();
  }, [onClose, resetForm]);

  return {
    values,
    errors,
    isSubmitting,
    isSectionEditor: values.role === SECTION_EDITOR_ROLE,
    onChange,
    onSubmitHandler,
    onCancelHandler,
  };
};
