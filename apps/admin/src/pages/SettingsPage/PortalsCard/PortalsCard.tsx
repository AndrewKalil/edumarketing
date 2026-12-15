import { CardSection, TextField } from "~components";
import { SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { PORTALS_CARD_COPY } from "./PortalsCard.constants";
import { validatePortalAddress } from "./PortalsCard.utils";
import type { PortalsCardProps } from "./PortalsCard.types";

// The addresses the website's top bar links to. Empty hides the link.
export const PortalsCard = (props: PortalsCardProps) => {
  const { schoolId, portals } = props;
  const { parentPortalUrl, teacherPortalUrl } = portals;

  return (
    <CardSection title={PORTALS_CARD_COPY.title} description={PORTALS_CARD_COPY.description}>
      <TextField
        label={PORTALS_CARD_COPY.parentPortal}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.ParentPortalUrl}
        effectiveValue={parentPortalUrl}
        placeholder={PORTALS_CARD_COPY.placeholder}
        helpText={PORTALS_CARD_COPY.helpText}
        validate={validatePortalAddress}
      />
      <TextField
        label={PORTALS_CARD_COPY.teacherPortal}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.TeacherPortalUrl}
        effectiveValue={teacherPortalUrl}
        placeholder={PORTALS_CARD_COPY.placeholder}
        helpText={PORTALS_CARD_COPY.helpText}
        validate={validatePortalAddress}
      />
    </CardSection>
  );
};
