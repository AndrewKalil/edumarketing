import { useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { message } from "antd";
import { useLocation, useNavigate } from "react-router-dom";

import { AppRoute, PASSWORD_STRENGTH_LABELS } from "~constants";
import { useSession } from "~providers";
import { AUTH_COPY, setPassword } from "~services";
import { getAuthErrorMessage, getPasswordStrength, isAuthLinkExpired } from "~utils";

import {
  RESET_PASSWORD_INITIAL_VALUES,
  RESET_PASSWORD_SCHEMA,
} from "./ResetPasswordPage.constants";

export const useResetPasswordPage = () => {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const { session, isLoading } = useSession();
  const [formError, setFormError] = useState<string | null>(null);

  const { values, errors, onChange, handleSubmit, isSubmitting } = useFormik({
    initialValues: RESET_PASSWORD_INITIAL_VALUES,
    validationSchema: RESET_PASSWORD_SCHEMA,
    onSubmit: async (formValues) => {
      setFormError(null);
      try {
        await setPassword({ password: formValues.password });
        message.success(AUTH_COPY.passwordUpdated);
        navigate(AppRoute.Dashboard, { replace: true });
      } catch (error) {
        setFormError(getAuthErrorMessage(error));
      }
    },
  });

  return {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    isLinkExpired: session === null || isAuthLinkExpired(hash),
    strengthLabel: PASSWORD_STRENGTH_LABELS[getPasswordStrength(values.password)],
    onChange,
    handleSubmit,
  };
};
