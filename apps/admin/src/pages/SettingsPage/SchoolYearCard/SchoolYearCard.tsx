import { FormControlLabel, Select } from "@kalortech/shared-components";
import { Link } from "react-router-dom";

import { CardSection, TextField } from "~components";
import { SchoolRoutePath } from "~constants";
import { ADMISSIONS_YEAR_MAX_LENGTH, SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { CURRENT_YEAR_FIELD_NAME, SCHOOL_YEAR_CARD_COPY } from "./SchoolYearCard.constants";
import { useSchoolYearCard } from "./SchoolYearCard.hooks";
import type { SchoolYearCardProps } from "./SchoolYearCard.types";

// The two year labels the school website shows in its titles.
export const SchoolYearCard = (props: SchoolYearCardProps) => {
  const { schoolId, admissionsYearLabel } = props;
  const { options, currentYearId, onChangeHandler } = useSchoolYearCard(props);

  return (
    <CardSection
      title={SCHOOL_YEAR_CARD_COPY.title}
      footer={
        <>
          <Link to={`../${SchoolRoutePath.YearRollover}`}>{SCHOOL_YEAR_CARD_COPY.startNewYear}</Link>. {SCHOOL_YEAR_CARD_COPY.startNewYearHint}
        </>
      }
    >
      <FormControlLabel label={SCHOOL_YEAR_CARD_COPY.currentYear} name={CURRENT_YEAR_FIELD_NAME} layout="vertical">
        <Select<string | null>
          id={CURRENT_YEAR_FIELD_NAME}
          name={CURRENT_YEAR_FIELD_NAME}
          value={currentYearId}
          options={options}
          placeholder={SCHOOL_YEAR_CARD_COPY.currentYearPlaceholder}
          onChange={onChangeHandler}
        />
      </FormControlLabel>
      <TextField
        label={SCHOOL_YEAR_CARD_COPY.admissionsYear}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.AdmissionsYearLabel}
        effectiveValue={admissionsYearLabel}
        placeholder={SCHOOL_YEAR_CARD_COPY.admissionsYearPlaceholder}
        maxLength={ADMISSIONS_YEAR_MAX_LENGTH}
      />
    </CardSection>
  );
};
