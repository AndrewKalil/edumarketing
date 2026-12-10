import { CardSection, MarkdownField, SwitchField } from "~components";
import { SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { ATHLETICS_CARD_COPY, ATHLETICS_REQUIREMENTS_ROWS } from "./AthleticsCard.constants";
import type { AthleticsCardProps } from "./AthleticsCard.types";

// Switch the Joining a team section on or off, and write its text. The text is kept when the switch is turned off.
export const AthleticsCard = (props: AthleticsCardProps) => {
  const { schoolId, athletics } = props;
  const { showRequirements, requirementsMd } = athletics;

  return (
    <CardSection title={ATHLETICS_CARD_COPY.title} description={ATHLETICS_CARD_COPY.description}>
      <SwitchField
        label={ATHLETICS_CARD_COPY.showRequirements}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.ShowAthleticsRequirements}
        effectiveValue={showRequirements}
      />
      {showRequirements && (
        <MarkdownField
          label={ATHLETICS_CARD_COPY.requirements}
          tableName={SCHOOL_PROFILES_TABLE}
          rowId={schoolId}
          field={SchoolProfileField.AthleticsRequirementsMd}
          effectiveValue={requirementsMd}
          placeholder={ATHLETICS_CARD_COPY.requirementsPlaceholder}
          rows={ATHLETICS_REQUIREMENTS_ROWS}
        />
      )}
    </CardSection>
  );
};
