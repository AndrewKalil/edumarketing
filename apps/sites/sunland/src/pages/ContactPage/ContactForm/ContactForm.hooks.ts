import { useCallback, useEffect, useRef, useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import type { FormEvent } from "react";
import type { FormikHelpers } from "formik";

import { ContactResultStatus, submitContactMessage } from "~services";
import type { ContactMessage } from "~services";

import { CONTACT_INITIAL_VALUES, CONTACT_SCHEMA } from "./ContactForm.constants";
import { ContactFormNotice } from "./ContactForm.types";
import { getFieldIssues } from "./ContactForm.utils";

export const useContactForm = () => {
  const [isSent, setIsSent] = useState(false);
  const [notice, setNotice] = useState(ContactFormNotice.None);
  const [submitCount, setSubmitCount] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  const onSubmit = useCallback(async (values: ContactMessage, helpers: FormikHelpers<ContactMessage>) => {
    setNotice(ContactFormNotice.None);
    const result = await submitContactMessage(values);
    if (result.status === ContactResultStatus.Sent) setIsSent(true);
    else if (result.status === ContactResultStatus.RateLimited) setNotice(ContactFormNotice.RateLimited);
    else if (result.status === ContactResultStatus.Failed) setNotice(ContactFormNotice.Failed);
    else helpers.setErrors(result.errors);
  }, []);

  const formik = useFormik<ContactMessage>({
    initialValues: CONTACT_INITIAL_VALUES,
    validationSchema: CONTACT_SCHEMA,
    onSubmit,
  });
  const { errors, isSubmitting, resetForm, handleSubmit } = formik;
  const issues = getFieldIssues(errors);

  // A failed submit moves focus to the summary so keyboard and screen reader users land on the errors.
  useEffect(() => {
    if (submitCount > 0 && issues.length > 0) summaryRef.current?.focus();
  }, [submitCount, issues.length]);

  const onSubmitHandler = useCallback(
    (event?: FormEvent<HTMLFormElement>) => {
      setSubmitCount((count) => count + 1);
      handleSubmit(event);
    },
    [handleSubmit],
  );

  const onSendAnotherHandler = useCallback(() => {
    resetForm();
    setIsSent(false);
    setNotice(ContactFormNotice.None);
  }, [resetForm]);

  return { formik, issues, isSent, notice, isSubmitting, summaryRef, onSubmitHandler, onSendAnotherHandler };
};
