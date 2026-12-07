import { useCallback, useMemo, useState } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import type { ChangeEvent } from "react";

import { useSetPageTitle } from "~hooks";
import {
  checkSchoolAvailability,
  createSchool,
  inviteUser,
  MEMBERSHIPS_QUERY_KEYS,
  PLATFORM_QUERY_KEYS,
  SCHOOL_ADMIN_ROLE,
  SchoolTakenError,
} from "~services";

import { CREATE_SCHOOL_COPY, CREATE_SCHOOL_INITIAL_VALUES } from "./CreateSchoolPage.constants";
import { CreateSchoolStep } from "./CreateSchoolPage.types";
import {
  fillDerivedValues,
  resolveBrandColours,
  suggestSchoolYear,
  toCreateSchoolInput,
  validateCreateSchoolStep,
} from "./CreateSchoolPage.utils";
import type { CreateSchoolFormValues, CreateSchoolResult } from "./CreateSchoolPage.types";

const SLUG_FIELD_NAME = "slug";
const LAST_STEP = CreateSchoolStep.Confirm;

// One form for the four steps. Nothing exists until Create: the school is made in one atomic RPC, then the first admin is invited.
export const useCreateSchoolPage = () => {
  useSetPageTitle(CREATE_SCHOOL_COPY.title);
  const queryClient = useQueryClient();
  const [step, setStep] = useState<CreateSchoolStep>(CreateSchoolStep.Details);
  const [isSlugEdited, setIsSlugEdited] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<CreateSchoolResult | null>(null);
  const suggestion = useMemo(() => suggestSchoolYear(new Date()), []);

  const { values, errors, onChange, setErrors, setValues } = useFormik<CreateSchoolFormValues>({
    initialValues: CREATE_SCHOOL_INITIAL_VALUES,
    onSubmit: () => undefined,
  });

  const filledValues = useMemo<CreateSchoolFormValues>(
    () => ({
      ...fillDerivedValues(values, isSlugEdited),
      yearLabel: values.yearLabel || suggestion.label,
      yearStartsOn: values.yearStartsOn || suggestion.startsOn,
      yearEndsOn: values.yearEndsOn || suggestion.endsOn,
    }),
    [values, isSlugEdited, suggestion],
  );

  const theme = useMemo(() => resolveBrandColours(filledValues), [filledValues]);

  const { mutateAsync: createAsync, isPending: isCreating } = useMutation({
    mutationFn: async (formValues: CreateSchoolFormValues): Promise<CreateSchoolResult> => {
      const input = toCreateSchoolInput(formValues);
      const schoolId = await createSchool(input);
      // The school stays even if the invitation fails; the success screen then says how to resend it.
      const isInviteSent = await inviteUser({
        schoolId,
        email: formValues.adminEmail.trim(),
        fullName: formValues.adminName.trim() || undefined,
        role: SCHOOL_ADMIN_ROLE,
        sections: [],
      }).then(
        () => true,
        () => false,
      );
      return { schoolSlug: input.slug, schoolName: input.name, hostname: input.hostname, isInviteSent };
    },
    onSuccess: async (created) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: PLATFORM_QUERY_KEYS.all }),
        queryClient.invalidateQueries({ queryKey: MEMBERSHIPS_QUERY_KEYS.all }),
      ]);
      setResult(created);
    },
    onError: (error: Error) => {
      if (error instanceof SchoolTakenError) {
        setErrors({ slug: CREATE_SCHOOL_COPY.slugTaken, hostname: CREATE_SCHOOL_COPY.hostnameTaken });
        setStep(CreateSchoolStep.Details);
        void message.error(CREATE_SCHOOL_COPY.takenBack);
        return;
      }
      void message.error(error.message || CREATE_SCHOOL_COPY.failed);
    },
  });

  const onChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.name === SLUG_FIELD_NAME) setIsSlugEdited(true);
      onChange(event);
    },
    [onChange],
  );

  const onPickPrimaryHandler = useCallback(
    (hex: string) => void setValues((current) => ({ ...current, brandPrimary: hex })),
    [setValues],
  );
  const onPickAccentHandler = useCallback(
    (hex: string) => void setValues((current) => ({ ...current, brandAccent: hex })),
    [setValues],
  );
  const onRemoveAccentHandler = useCallback(
    () => void setValues((current) => ({ ...current, brandAccent: "" })),
    [setValues],
  );
  const onPickerCloseHandler = useCallback(() => undefined, []);

  const onNextHandler = useCallback(async () => {
    const stepErrors = validateCreateSchoolStep({ step, values: filledValues });
    if (step === CreateSchoolStep.Brand && theme.problems.length > 0) {
      stepErrors.brandPrimary = CREATE_SCHOOL_COPY.brandProblems;
    }
    if (step === CreateSchoolStep.Details && Object.keys(stepErrors).length === 0) {
      setIsChecking(true);
      const availability = await checkSchoolAvailability({
        slug: filledValues.slug,
        hostname: filledValues.hostname.trim().toLowerCase() || null,
      }).finally(() => setIsChecking(false));
      if (availability.isSlugTaken) stepErrors.slug = CREATE_SCHOOL_COPY.slugTaken;
      if (availability.isHostnameTaken) stepErrors.hostname = CREATE_SCHOOL_COPY.hostnameTaken;
    }
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    // Lock the derived values in, so later edits to the name never shift them.
    void setValues(filledValues);
    setStep((current) => Math.min(current + 1, LAST_STEP));
  }, [step, filledValues, theme, setErrors, setValues]);

  const onBackHandler = useCallback(() => {
    setErrors({});
    setStep((current) => Math.max(current - 1, CreateSchoolStep.Details));
  }, [setErrors]);

  const onConfirmHandler = useCallback(async () => {
    await createAsync(filledValues).catch(() => undefined);
  }, [createAsync, filledValues]);

  return {
    step,
    result,
    values: filledValues,
    errors,
    theme,
    isChecking,
    isCreating,
    onChange: onChangeHandler,
    onPickPrimaryHandler,
    onPickAccentHandler,
    onRemoveAccentHandler,
    onPickerCloseHandler,
    onNextHandler,
    onBackHandler,
    onConfirmHandler,
  };
};
