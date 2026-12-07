import { FormControlLabel, Input, Select } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { PLAN_OPTIONS, SCHOOL_DETAILS_COPY } from "./SchoolDetailsStep.constants";
import type { SchoolDetailsStepProps } from "./SchoolDetailsStep.types";

// Step 1: identity, plan, time zone and domain.
export const SchoolDetailsStep = (props: SchoolDetailsStepProps) => {
  const { values, errors, onChange } = props;
  const { name, shortName, slug, plan, timezone, hostname } = values;
  const { name: nameError, shortName: shortNameError, slug: slugError, timezone: timezoneError, hostname: hostnameError } = errors;

  return (
    <CardSection title={SCHOOL_DETAILS_COPY.title} description={SCHOOL_DETAILS_COPY.description}>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.name} name="name" layout="vertical">
        <Input id="name" name="name" value={name} error={nameError} onChange={onChange} />
      </FormControlLabel>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.shortName} name="shortName" layout="vertical">
        <Input id="shortName" name="shortName" value={shortName} error={shortNameError} onChange={onChange} />
      </FormControlLabel>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{SCHOOL_DETAILS_COPY.shortNameHelp}</p>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.slug} name="slug" layout="vertical">
        <Input id="slug" name="slug" value={slug} error={slugError} onChange={onChange} />
      </FormControlLabel>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{SCHOOL_DETAILS_COPY.slugHelp}</p>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.plan} name="plan" layout="vertical">
        <Select name="plan" value={plan} options={PLAN_OPTIONS} onChange={onChange} />
      </FormControlLabel>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.timezone} name="timezone" layout="vertical">
        <Input id="timezone" name="timezone" value={timezone} error={timezoneError} onChange={onChange} />
      </FormControlLabel>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{SCHOOL_DETAILS_COPY.timezoneHelp}</p>
      <FormControlLabel label={SCHOOL_DETAILS_COPY.hostname} name="hostname" layout="vertical">
        <Input id="hostname" name="hostname" value={hostname} error={hostnameError} onChange={onChange} />
      </FormControlLabel>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{SCHOOL_DETAILS_COPY.hostnameHelp}</p>
    </CardSection>
  );
};
