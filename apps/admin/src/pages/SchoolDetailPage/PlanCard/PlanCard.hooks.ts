import { useCallback } from "react";

import { SCHOOL_PLANS_IN_ORDER } from "~services";
import type { SchoolPlan } from "~services";

export const usePlanCard = (onChangePlan: (plan: SchoolPlan) => void) => {
  const onChangeHandler = useCallback(
    (event: { target: { value: unknown } }) => {
      const plan = SCHOOL_PLANS_IN_ORDER.find((candidate) => candidate === event.target.value);
      if (plan) onChangePlan(plan);
    },
    [onChangePlan],
  );

  return { onChangeHandler };
};
