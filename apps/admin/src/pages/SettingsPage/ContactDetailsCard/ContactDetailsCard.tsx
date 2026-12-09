import { CardSection, TextAreaField, TextField } from "~components";
import { SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { CONTACT_ADDRESS_ROWS, CONTACT_DETAILS_CARD_COPY } from "./ContactDetailsCard.constants";
import type { ContactDetailsCardProps } from "./ContactDetailsCard.types";

// The school's phone, email, office hours and address. No format checks: a value may still be a [placeholder].
export const ContactDetailsCard = (props: ContactDetailsCardProps) => {
  const { schoolId, details } = props;
  const { phone, email, officeHours, address } = details;

  return (
    <CardSection variant="sheet" title={CONTACT_DETAILS_CARD_COPY.title} description={CONTACT_DETAILS_CARD_COPY.description}>
      <TextField
        label={CONTACT_DETAILS_CARD_COPY.phone}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.Phone}
        effectiveValue={phone}
        placeholder={CONTACT_DETAILS_CARD_COPY.phonePlaceholder}
      />
      <TextField
        label={CONTACT_DETAILS_CARD_COPY.email}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.Email}
        effectiveValue={email}
        placeholder={CONTACT_DETAILS_CARD_COPY.emailPlaceholder}
      />
      <TextField
        label={CONTACT_DETAILS_CARD_COPY.officeHours}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.OfficeHours}
        effectiveValue={officeHours}
        placeholder={CONTACT_DETAILS_CARD_COPY.officeHoursPlaceholder}
      />
      <TextAreaField
        label={CONTACT_DETAILS_CARD_COPY.address}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.Address}
        effectiveValue={address}
        placeholder={CONTACT_DETAILS_CARD_COPY.addressPlaceholder}
        rows={CONTACT_ADDRESS_ROWS}
      />
    </CardSection>
  );
};
