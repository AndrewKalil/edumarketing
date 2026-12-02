import { useCallback, useMemo } from "react";

import type { SchoolYearCardProps } from "./SchoolYearCard.types";

export const useSchoolYearCard = (props: SchoolYearCardProps) => {
  const { years, onCurrentYearChange } = props;

  const options = useMemo(() => years.map((year) => ({ value: year.id, label: year.label })), [years]);
  const currentYearId = years.find((year) => year.isCurrent)?.id ?? null;

  const onChangeHandler = useCallback(
    (event: { target: { value: string | null } }) => {
      const { value } = event.target;
      if (value && value !== currentYearId) onCurrentYearChange(value);
    },
    [currentYearId, onCurrentYearChange],
  );

  return { options, currentYearId, onChangeHandler };
};
