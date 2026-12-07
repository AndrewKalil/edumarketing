import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button } from "antd";

import { CardSection } from "~components";

import { NAME_CARD_COPY } from "./NameCard.constants";
import { useNameCard } from "./NameCard.hooks";

export const NameCard = () => {
  const { values, errors, onChange, handleSubmit, isSubmitting, isDisabled } = useNameCard();
  const { name } = values;
  const { name: nameError } = errors;

  return (
    <CardSection title={NAME_CARD_COPY.title} description={NAME_CARD_COPY.description}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <FormControlLabel label={NAME_CARD_COPY.label} name="name" layout="vertical">
          <Input id="name" name="name" autoComplete="name" value={name} error={nameError} onChange={onChange} />
        </FormControlLabel>
        <div>
          <Button type="primary" htmlType="submit" loading={isSubmitting} disabled={isDisabled}>
            {NAME_CARD_COPY.submit}
          </Button>
        </div>
      </form>
    </CardSection>
  );
};
