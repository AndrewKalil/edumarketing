import { DatePicker, FormControlLabel, Input } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { CHOOSE_YEAR_COPY } from "./ChooseYear.constants";
import type { ChooseYearProps } from "./ChooseYear.types";

// Step 1: name and dates of the new year.
export const ChooseYear = (props: ChooseYearProps) => {
  const { values, errors, onChange } = props;
  const { label, startsOn, endsOn } = values;
  const { label: labelError, startsOn: startsOnError, endsOn: endsOnError } = errors;

  return (
    <CardSection title={CHOOSE_YEAR_COPY.title} description={CHOOSE_YEAR_COPY.description}>
      <FormControlLabel label={CHOOSE_YEAR_COPY.label} name="label" layout="vertical">
        <Input id="label" name="label" value={label} error={labelError} onChange={onChange} />
      </FormControlLabel>
      <FormControlLabel label={CHOOSE_YEAR_COPY.startsOn} name="startsOn" layout="vertical">
        <DatePicker id="startsOn" name="startsOn" value={startsOn} error={startsOnError} onChange={onChange} />
      </FormControlLabel>
      <FormControlLabel label={CHOOSE_YEAR_COPY.endsOn} name="endsOn" layout="vertical">
        <DatePicker id="endsOn" name="endsOn" value={endsOn} error={endsOnError} onChange={onChange} />
      </FormControlLabel>
    </CardSection>
  );
};
