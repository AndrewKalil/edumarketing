import { useCallback, useRef, useState } from "react";
import { normaliseYearLabel } from "@edumarketing/domain";

import { useIsReadOnly } from "~hooks";

import type { NewAchievementFormProps } from "./NewAchievementForm.types";

// Holds the title and year locally. The moment both are filled the achievement is created in the draft, once.
export const useNewAchievementForm = (props: NewAchievementFormProps) => {
  const { onCreate } = props;
  const isReadOnly = useIsReadOnly();
  const [title, setTitle] = useState("");
  const [yearLabel, setYearLabel] = useState("");
  const isCreatedRef = useRef(false);

  const tryCreate = useCallback(
    (nextTitle: string, nextYearLabel: string) => {
      const trimmedTitle = nextTitle.trim();
      const normalisedYear = normaliseYearLabel(nextYearLabel);
      if (isCreatedRef.current || trimmedTitle === "" || normalisedYear === "") return;
      isCreatedRef.current = true;
      onCreate({ title: trimmedTitle, yearLabel: normalisedYear });
    },
    [onCreate],
  );

  const onTitleChangeHandler = useCallback((event: { target: { value: string } }) => setTitle(event.target.value), []);
  const onYearChangeHandler = useCallback((event: { target: { value: string } }) => setYearLabel(event.target.value), []);
  const onTitleBlurHandler = useCallback(() => tryCreate(title, yearLabel), [tryCreate, title, yearLabel]);
  const onYearBlurHandler = useCallback(() => tryCreate(title, yearLabel), [tryCreate, title, yearLabel]);
  const onPickHandler = useCallback(
    (label: string) => {
      setYearLabel(label);
      tryCreate(title, label);
    },
    [tryCreate, title],
  );

  return {
    title,
    yearLabel,
    isReadOnly,
    onTitleChangeHandler,
    onYearChangeHandler,
    onTitleBlurHandler,
    onYearBlurHandler,
    onPickHandler,
  };
};
