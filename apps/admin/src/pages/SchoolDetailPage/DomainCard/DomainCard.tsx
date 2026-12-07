import { FormControlLabel, Input } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { DOMAIN_CARD_COPY } from "./DomainCard.constants";
import { useDomainCard } from "./DomainCard.hooks";
import type { DomainCardProps } from "./DomainCard.types";

export const DomainCard = (props: DomainCardProps) => {
  const { value, error, onChangeHandler, onBlurHandler } = useDomainCard(props);

  return (
    <CardSection title={DOMAIN_CARD_COPY.title} description={DOMAIN_CARD_COPY.description}>
      <FormControlLabel label={DOMAIN_CARD_COPY.label} name="hostname" layout="vertical">
        <Input id="hostname" name="hostname" value={value} error={error} onChange={onChangeHandler} onBlur={onBlurHandler} />
      </FormControlLabel>
    </CardSection>
  );
};
