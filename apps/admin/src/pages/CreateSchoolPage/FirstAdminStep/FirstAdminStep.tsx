import { DatePicker, FormControlLabel, Input } from "@kalortech/shared-components";

import { CardSection } from "~components";

import { FIRST_ADMIN_COPY } from "./FirstAdminStep.constants";
import type { FirstAdminStepProps } from "./FirstAdminStep.types";

// Step 3: who gets the invitation, and the school year the new school starts with.
export const FirstAdminStep = (props: FirstAdminStepProps) => {
  const { values, errors, onChange } = props;
  const { adminEmail, adminName, yearLabel, yearStartsOn, yearEndsOn } = values;
  const { adminEmail: emailError, yearLabel: yearLabelError, yearStartsOn: startsError, yearEndsOn: endsError } = errors;

  return (
    <div className="flex flex-col gap-4">
      <CardSection title={FIRST_ADMIN_COPY.adminTitle} description={FIRST_ADMIN_COPY.adminDescription}>
        <FormControlLabel label={FIRST_ADMIN_COPY.email} name="adminEmail" layout="vertical">
          <Input id="adminEmail" name="adminEmail" value={adminEmail} error={emailError} onChange={onChange} />
        </FormControlLabel>
        <FormControlLabel label={FIRST_ADMIN_COPY.fullName} name="adminName" layout="vertical">
          <Input id="adminName" name="adminName" value={adminName} onChange={onChange} />
        </FormControlLabel>
      </CardSection>
      <CardSection title={FIRST_ADMIN_COPY.yearTitle} description={FIRST_ADMIN_COPY.yearDescription}>
        <FormControlLabel label={FIRST_ADMIN_COPY.yearLabel} name="yearLabel" layout="vertical">
          <Input id="yearLabel" name="yearLabel" value={yearLabel} error={yearLabelError} onChange={onChange} />
        </FormControlLabel>
        <FormControlLabel label={FIRST_ADMIN_COPY.startsOn} name="yearStartsOn" layout="vertical">
          <DatePicker id="yearStartsOn" name="yearStartsOn" value={yearStartsOn} error={startsError} onChange={onChange} />
        </FormControlLabel>
        <FormControlLabel label={FIRST_ADMIN_COPY.endsOn} name="yearEndsOn" layout="vertical">
          <DatePicker id="yearEndsOn" name="yearEndsOn" value={yearEndsOn} error={endsError} onChange={onChange} />
        </FormControlLabel>
      </CardSection>
    </div>
  );
};
