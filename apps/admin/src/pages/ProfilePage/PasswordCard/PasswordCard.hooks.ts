import { useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { message } from "antd";

import { PASSWORD_STRENGTH_LABELS } from "~constants";
import { changePassword } from "~services";
import { getAuthErrorMessage, getPasswordStrength } from "~utils";

import { PASSWORD_CARD_COPY, PASSWORD_CARD_INITIAL_VALUES, PASSWORD_CARD_SCHEMA } from "./PasswordCard.constants";

export const usePasswordCard = () => {
  const [formError, setFormError] = useState<string | null>(null);

  const form = useFormik({
    initialValues: PASSWORD_CARD_INITIAL_VALUES,
    validationSchema: PASSWORD_CARD_SCHEMA,
    onSubmit: async (formValues, helpers) => {
      setFormError(null);
      try {
        await changePassword(formValues.password);
        message.success(PASSWORD_CARD_COPY.saved);
        helpers.resetForm();
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  return {
    ...form,
    formError,
    strengthLabel: PASSWORD_STRENGTH_LABELS[getPasswordStrength(form.values.password)],
  };
};
