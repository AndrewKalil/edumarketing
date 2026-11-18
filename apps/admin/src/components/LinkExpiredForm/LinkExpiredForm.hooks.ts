import { useState } from "react";
import { useFormik } from "@kalortech/shared-logic";

import { sendMagicLink } from "~services";
import { getAuthErrorMessage } from "~utils";

import { LINK_EXPIRED_FORM_SCHEMA } from "./LinkExpiredForm.constants";
import type { LinkExpiredFormProps } from "./LinkExpiredForm.types";

export const useLinkExpiredForm = (options: LinkExpiredFormProps) => {
  const { initialEmail = "", onMagicLinkSent } = options;
  const [formError, setFormError] = useState<string | null>(null);

  const { values, errors, onChange, handleSubmit, isSubmitting } = useFormik({
    initialValues: { email: initialEmail },
    validationSchema: LINK_EXPIRED_FORM_SCHEMA,
    onSubmit: async (formValues) => {
      setFormError(null);
      const email = formValues.email.trim();
      try {
        await sendMagicLink(email);
        onMagicLinkSent(email);
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  return { values, errors, formError, isSubmitting, onChange, handleSubmit };
};
