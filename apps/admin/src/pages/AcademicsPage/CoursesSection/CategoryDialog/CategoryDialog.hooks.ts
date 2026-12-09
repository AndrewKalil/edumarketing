import { useCallback, useEffect, useState } from "react";

import { CategoryDialogMode } from "../CoursesSection.constants";
import type { CategoryDialogProps, CategoryNameChangeEvent } from "./CategoryDialog.types";

export const useCategoryDialog = (props: CategoryDialogProps) => {
  const { state, onConfirm } = props;
  const [name, setName] = useState("");

  // Each opening starts from the category's current name (empty for a new one).
  useEffect(() => {
    setName(state?.name ?? "");
  }, [state]);

  const trimmedName = name.trim();
  const isConfirmDisabled = trimmedName === "" || trimmedName === state?.name;

  const onChangeHandler = useCallback((event: CategoryNameChangeEvent) => setName(event.target.value), []);
  const onOkHandler = useCallback(() => {
    if (!isConfirmDisabled) onConfirm(trimmedName);
  }, [isConfirmDisabled, onConfirm, trimmedName]);

  return {
    name,
    isNew: state?.mode === CategoryDialogMode.New,
    isConfirmDisabled,
    onChangeHandler,
    onOkHandler,
  };
};
