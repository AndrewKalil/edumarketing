import { useCallback, useEffect, useState } from "react";
import { DEFAULT_CATEGORY_ICON, getNextCategoryColour } from "@edumarketing/domain";

import { CategoryDialogMode } from "../CoursesSection.constants";
import type { CategoryDialogProps, CategoryDialogValues, CategoryFieldChangeEvent } from "./CategoryDialog.types";

const EMPTY_VALUES: CategoryDialogValues = { name: "", icon: null, colour: null };

export const useCategoryDialog = (props: CategoryDialogProps) => {
  const { state, usedColours, onConfirm } = props;
  const [values, setValues] = useState<CategoryDialogValues>(EMPTY_VALUES);

  // Each opening starts from the saved values. A new category gets the default icon and the next unused colour.
  useEffect(() => {
    if (state === null) return;
    setValues(
      state.mode === CategoryDialogMode.New
        ? { name: "", icon: DEFAULT_CATEGORY_ICON, colour: getNextCategoryColour(usedColours) }
        : { name: state.name, icon: state.icon, colour: state.colour },
    );
    // usedColours is read only at opening; changes while open must not reset the form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const trimmedName = values.name.trim();
  const isUnchanged =
    state !== null &&
    state.mode === CategoryDialogMode.Rename &&
    trimmedName === state.name &&
    values.icon === state.icon &&
    values.colour === state.colour;
  const isConfirmDisabled = trimmedName === "" || isUnchanged;

  // The name input and both picker fields fire change events carrying their own name.
  const onChangeHandler = useCallback((event: CategoryFieldChangeEvent) => {
    const { name, value } = event.target as unknown as { name: string; value: string | null };
    setValues((current) => ({ ...current, [name]: value }));
  }, []);

  const onOkHandler = useCallback(() => {
    if (!isConfirmDisabled) onConfirm({ ...values, name: trimmedName });
  }, [isConfirmDisabled, onConfirm, values, trimmedName]);

  return {
    values,
    isNew: state?.mode === CategoryDialogMode.New,
    isConfirmDisabled,
    onChangeHandler,
    onOkHandler,
  };
};
