import { useCallback, useMemo, useState } from "react";
import { calendarDateToString, getSchoolToday } from "@edumarketing/domain";
import { useFormik } from "@kalortech/shared-logic";
import { useMutation, useQuery } from "@tanstack/react-query";
import { message } from "antd";

import { useCurrentSchool, useInvalidateDraftData, useSetPageTitle } from "~hooks";
import { SCHOOL_YEARS_QUERY_KEYS, getSchoolYears, previewSchoolYearRollover, startSchoolYearToDraft } from "~services";

import { ROLLOVER_FORM_SCHEMA, ROLLOVER_INITIAL_VALUES, YEAR_ROLLOVER_COPY } from "../YearRolloverPage.constants";
import { RolloverStep } from "../YearRolloverPage.types";
import { suggestSchoolYear, validateYearStep } from "../YearRolloverPage.utils";
import { useRolloverGallery } from "./useRolloverGallery";
import type { RolloverFormValues } from "../YearRolloverPage.types";

const ROLLOVER_PREVIEW_QUERY_KEY = "rolloverPreview";
const ROLLOVER_STEPS = [
  RolloverStep.ChooseYear,
  RolloverStep.Review,
  RolloverStep.Gallery,
  RolloverStep.Theme,
  RolloverStep.Confirm,
];

// One form for the four steps. The preview counts come from the server, so what step 2 shows is what step 4 does.
export const useYearRolloverPage = () => {
  useSetPageTitle(YEAR_ROLLOVER_COPY.title);
  const { school } = useCurrentSchool();
  const invalidate = useInvalidateDraftData();
  const [step, setStep] = useState<RolloverStep>(RolloverStep.ChooseYear);
  const [isDone, setIsDone] = useState(false);
  const schoolId = school?.id ?? "";
  const timezone = school?.timezone ?? "UTC";

  const { data: years, isLoading: isYearsLoading } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const activeYears = useMemo(() => (years ?? []).filter((year) => !year.archivedAt), [years]);
  const currentYear = useMemo(() => activeYears.find((year) => year.isCurrent) ?? null, [activeYears]);
  const existingLabels = useMemo(() => activeYears.map((year) => year.label), [activeYears]);
  const suggestion = useMemo(
    () => suggestSchoolYear({ currentYear, today: calendarDateToString(getSchoolToday(new Date(), timezone)) }),
    [currentYear, timezone],
  );

  const gallery = useRolloverGallery({ schoolId, currentYearId: currentYear?.id ?? null });
  const { hasPhotos } = gallery;

  // A school with no photos in the closing year skips the gallery step.
  const visibleSteps = useMemo(
    () => ROLLOVER_STEPS.filter((candidate) => candidate !== RolloverStep.Gallery || hasPhotos),
    [hasPhotos],
  );

  const { mutateAsync: startAsync, isPending: isStarting } = useMutation({
    mutationFn: startSchoolYearToDraft,
    onSuccess: async () => {
      await invalidate();
      setIsDone(true);
    },
    onError: (error: Error) => message.error(error.message || YEAR_ROLLOVER_COPY.failed),
  });

  const { values, errors, onChange, setErrors, setValues } = useFormik<RolloverFormValues>({
    initialValues: ROLLOVER_INITIAL_VALUES,
    validationSchema: ROLLOVER_FORM_SCHEMA,
    onSubmit: () => undefined,
  });

  // The suggestion arrives with the years; fill the empty fields once, never over what the admin typed.
  const filledValues = useMemo(
    () => ({
      ...values,
      label: values.label || suggestion.label,
      startsOn: values.startsOn || suggestion.startsOn,
      endsOn: values.endsOn || suggestion.endsOn,
    }),
    [values, suggestion],
  );

  const options = useMemo(
    () => ({
      archiveStudents: values.archiveStudents,
      archiveBookLists: values.archiveBookLists,
      copyTerms: values.copyTerms,
      makeCurrent: values.makeCurrent,
      themeText: values.themeText,
      themeReference: values.themeReference,
      gallery: gallery.option,
    }),
    [values, gallery.option],
  );

  // Counts do not depend on the theme text, so typing a theme never refetches.
  const previewOptions = useMemo(
    () => ({ ...options, themeText: "", themeReference: "" }),
    [options],
  );

  const { data: preview, isLoading: isPreviewLoading } = useQuery({
    queryKey: [ROLLOVER_PREVIEW_QUERY_KEY, schoolId, previewOptions],
    queryFn: () => previewSchoolYearRollover({ schoolId, options: previewOptions }),
    enabled: schoolId !== "" && step >= RolloverStep.Review,
    refetchOnWindowFocus: false,
  });

  const onNextHandler = useCallback(() => {
    if (step === RolloverStep.ChooseYear) {
      const stepErrors = validateYearStep({ values: filledValues, existingLabels });
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
      // Lock the suggestion in, so later edits to the current year never shift it.
      void setValues(filledValues);
    }
    setStep((current) => visibleSteps[Math.min(visibleSteps.indexOf(current) + 1, visibleSteps.length - 1)]);
  }, [step, filledValues, existingLabels, setErrors, setValues, visibleSteps]);

  const onBackHandler = useCallback(
    () => setStep((current) => visibleSteps[Math.max(visibleSteps.indexOf(current) - 1, 0)]),
    [visibleSteps],
  );

  const onConfirmHandler = useCallback(async () => {
    await startAsync({
      schoolId,
      label: filledValues.label.trim(),
      startsOn: filledValues.startsOn,
      endsOn: filledValues.endsOn,
      options,
    });
  }, [startAsync, schoolId, filledValues, options]);

  return {
    isLoading: isYearsLoading || schoolId === "",
    isDone,
    step,
    visibleSteps,
    gallery,
    values: filledValues,
    errors,
    currentYearLabel: currentYear?.label ?? null,
    preview: preview ?? null,
    isPreviewLoading,
    isStarting,
    onChange,
    onNextHandler,
    onBackHandler,
    onConfirmHandler,
  };
};
