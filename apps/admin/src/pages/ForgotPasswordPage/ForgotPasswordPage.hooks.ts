import { useState } from "react";
import { useFormik } from "@kalortech/shared-logic";

import { requestPasswordReset } from "~services";
import { getAuthErrorMessage } from "~utils";

import { FORGOT_PASSWORD_SCHEMA } from "./ForgotPasswordPage.constants";

export const useForgotPasswordPage = () => {
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { values, errors, onChange, handleSubmit, isSubmitting } = useFormik({
    initialValues: { email: "" },
    validationSchema: FORGOT_PASSWORD_SCHEMA,
    onSubmit: async (formValues) => {
      setFormError(null);
      const email = formValues.email.trim();
      try {
        await requestPasswordReset(email);
        setSentToEmail(email);
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  return { values, errors, sentToEmail, formError, isSubmitting, onChange, handleSubmit };
};
