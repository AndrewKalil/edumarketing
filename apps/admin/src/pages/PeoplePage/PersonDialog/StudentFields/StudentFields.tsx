import { CardSection, SelectField, TextField } from "~components";
import { PEOPLE_TABLE, PersonField } from "~services";

import { PersonFocusField } from "../../PeoplePage.constants";
import { getPersonInputId } from "../../PeoplePage.utils";
import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { useStudentFields } from "./StudentFields.hooks";
import type { StudentFieldsProps } from "./StudentFields.types";

// A student leader: name, gender, role (worded by gender) and school year. Consent has its own card below.
export const StudentFields = (props: StudentFieldsProps) => {
  const { person, divisionOptions } = props;
  const { roleOptions, genderOptions, yearOptions } = useStudentFields(props);

  return (
    <CardSection isFlush title={PERSON_DIALOG_COPY.studentDetailsTitle}>
      <div id={getPersonInputId(person.id, PersonFocusField.Name)}>
        <TextField
          label={PERSON_DIALOG_COPY.nameLabel}
          tableName={PEOPLE_TABLE}
          rowId={person.id}
          field={PersonField.FullName}
          inputId={getPersonInputId(person.id, PersonField.FullName)}
          effectiveValue={person.fullName}
          placeholder={PERSON_DIALOG_COPY.namePlaceholder}
          isRequired
        />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField<string>
          label={PERSON_DIALOG_COPY.genderLabel}
          tableName={PEOPLE_TABLE}
          rowId={person.id}
          field={PersonField.Gender}
          effectiveValue={person.gender}
          options={genderOptions}
        />
        <div id={getPersonInputId(person.id, PersonFocusField.Role)} className="flex flex-col gap-1">
          <SelectField<string>
            label={PERSON_DIALOG_COPY.roleLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.Role}
            effectiveValue={person.role}
            options={roleOptions}
          />
          <p className="m-0 text-xs text-[color:var(--color-muted)]">{PERSON_DIALOG_COPY.roleHint}</p>
        </div>
      </div>
      <SelectField<string>
        label={PERSON_DIALOG_COPY.schoolYearLabel}
        tableName={PEOPLE_TABLE}
        rowId={person.id}
        field={PersonField.SchoolYearId}
        effectiveValue={person.schoolYearId}
        options={yearOptions}
      />
      <SelectField<string>
        label={PERSON_DIALOG_COPY.divisionLabel}
        tableName={PEOPLE_TABLE}
        rowId={person.id}
        field={PersonField.DivisionId}
        effectiveValue={person.divisionId}
        options={divisionOptions}
        placeholder={PERSON_DIALOG_COPY.divisionPlaceholder}
      />
    </CardSection>
  );
};
