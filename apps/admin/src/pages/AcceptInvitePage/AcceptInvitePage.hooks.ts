import { useCallback, useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { useLocation, useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";
import { useSession } from "~providers";
import { setPassword } from "~services";
import { getAuthErrorMessage, isAuthLinkExpired } from "~utils";

import {
  ACCEPT_INVITE_INITIAL_VALUES,
  ACCEPT_INVITE_SCHEMA,
} from "./AcceptInvitePage.constants";

export const useAcceptInvitePage = () => {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const { session, isLoading } = useSession();
  const [formError, setFormError] = useState<string | null>(null);
  const [resentToEmail, setResentToEmail] = useState<string | null>(null);

  const { values, errors, onChange, handleSubmit, isSubmitting } = useFormik({
    initialValues: ACCEPT_INVITE_INITIAL_VALUES,
    validationSchema: ACCEPT_INVITE_SCHEMA,
    onSubmit: async (formValues) => {
      setFormError(null);
      try {
        await setPassword({
          password: formValues.password,
          fullName: formValues.fullName.trim(),
        });
        navigate(AppRoute.Dashboard, { replace: true });
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  const onMagicLinkSentHandler = useCallback((email: string) => {
    setResentToEmail(email);
  }, []);

  const onUseDifferentEmailHandler = useCallback(() => {
    setResentToEmail(null);
  }, []);

  return {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    isLinkExpired: session === null || isAuthLinkExpired(hash),
    resentToEmail,
    onChange,
    handleSubmit,
    onMagicLinkSentHandler,
    onUseDifferentEmailHandler,
  };
};
