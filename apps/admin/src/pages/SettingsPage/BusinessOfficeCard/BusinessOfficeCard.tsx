import { CardSection, TextField } from "~components";
import { SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { BUSINESS_OFFICE_CARD_COPY } from "./BusinessOfficeCard.constants";
import type { BusinessOfficeCardProps } from "./BusinessOfficeCard.types";

// When the business office takes payments and where families send receipts. No format checks: a value may still be a [placeholder].
export const BusinessOfficeCard = (props: BusinessOfficeCardProps) => {
  const { schoolId, details } = props;
  const { businessOfficeHours, businessOfficeEmail } = details;

  return (
    <CardSection title={BUSINESS_OFFICE_CARD_COPY.title} description={BUSINESS_OFFICE_CARD_COPY.description}>
      <TextField
        label={BUSINESS_OFFICE_CARD_COPY.hours}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BusinessOfficeHours}
        effectiveValue={businessOfficeHours}
        placeholder={BUSINESS_OFFICE_CARD_COPY.hoursPlaceholder}
      />
      <TextField
        label={BUSINESS_OFFICE_CARD_COPY.email}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BusinessOfficeEmail}
        effectiveValue={businessOfficeEmail}
        placeholder={BUSINESS_OFFICE_CARD_COPY.emailPlaceholder}
      />
    </CardSection>
  );
};
