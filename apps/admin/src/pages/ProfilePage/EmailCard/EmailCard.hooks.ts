import { useState } from "react";
import { useFormik } from "@kalortech/shared-logic";

import { useSession } from "~providers";
import { changeEmail } from "~services";
import { getAuthErrorMessage } from "~utils";

import { EMAIL_CARD_SCHEMA } from "./EmailCard.constants";

export const useEmailCard = () => {
  const { user } = useSession();
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const form = useFormik({
    initialValues: { email: "" },
    validationSchema: EMAIL_CARD_SCHEMA,
    onSubmit: async (formValues, helpers) => {
      setFormError(null);
      try {
        const email = formValues.email.trim();
        await changeEmail(email);
        setPendingEmail(email);
        helpers.resetForm();
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  return { ...form, currentEmail: user?.email ?? "", pendingEmail, formError };
};
