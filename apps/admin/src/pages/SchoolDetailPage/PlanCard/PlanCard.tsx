import { FormControlLabel, Select } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { PLAN_CARD_COPY, PLAN_OPTIONS } from "./PlanCard.constants";
import { usePlanCard } from "./PlanCard.hooks";
import type { PlanCardProps } from "./PlanCard.types";

export const PlanCard = (props: PlanCardProps) => {
  const { plan, isSaving, onChangePlan } = props;
  const { onChangeHandler } = usePlanCard(onChangePlan);

  return (
    <CardSection title={PLAN_CARD_COPY.title} description={PLAN_CARD_COPY.description}>
      <FormControlLabel label={PLAN_CARD_COPY.label} name="plan" layout="vertical">
        <Select name="plan" value={plan} options={PLAN_OPTIONS} disabled={isSaving} onChange={onChangeHandler} />
      </FormControlLabel>
    </CardSection>
  );
};
