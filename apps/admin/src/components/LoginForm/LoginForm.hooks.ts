import { useCallback, useRef, useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { useMutation } from "@tanstack/react-query";
import type { InputRef } from "antd";

import { EMAIL_FIELD } from "~constants";
import { sendMagicLink, signInWithPassword } from "~services";
import { getAuthErrorMessage } from "~utils";

import {
  LOGIN_FORM_INITIAL_VALUES,
  LOGIN_FORM_SCHEMA,
} from "./LoginForm.constants";
import type { LoginFormProps } from "./LoginForm.types";

export const useLoginForm = (options: LoginFormProps) => {
  const { initialEmail = "", onSuccess, onMagicLinkSent } = options;
  const passwordRef = useRef<InputRef>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { mutateAsync: signInAsync } = useMutation({
    mutationFn: signInWithPassword,
  });
  const { mutateAsync: sendMagicLinkAsync, isPending: isMagicLinkPending } =
    useMutation({ mutationFn: sendMagicLink });

  const { values, errors, onChange, handleSubmit, isSubmitting, setErrors } =
    useFormik({
      initialValues: { ...LOGIN_FORM_INITIAL_VALUES, email: initialEmail },
      validationSchema: LOGIN_FORM_SCHEMA,
      onSubmit: async (formValues) => {
        setFormError(null);
        try {
          await signInAsync({
            email: formValues.email.trim(),
            password: formValues.password,
          });
          onSuccess?.();
        } catch (error) {
          setFormError(getAuthErrorMessage(error));
          passwordRef.current?.focus();
        }
      },
    });

  const onMagicLinkHandler = useCallback(async () => {
    setFormError(null);
    const isEmailValid = await EMAIL_FIELD.isValid(values.email);
    if (!isEmailValid) {
      setErrors({ email: "Enter a valid email address." });
      return;
    }
    try {
      await sendMagicLinkAsync(values.email.trim());
      onMagicLinkSent(values.email.trim());
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
    }
  }, [values.email, setErrors, sendMagicLinkAsync, onMagicLinkSent]);

  return {
    values,
    errors,
    formError,
    passwordRef,
    isSubmitting,
    isMagicLinkPending,
    onChange,
    handleSubmit,
    onMagicLinkHandler,
  };
};
