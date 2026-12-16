import cn from "classnames";

import { CardSection, MarkdownField, SelectField, SwitchField, TextField } from "~components";
import { PEOPLE_TABLE, PersonField } from "~services";

import { PERSON_BIO_ROWS, PersonFocusField } from "../../PeoplePage.constants";
import { getPersonInputId } from "../../PeoplePage.utils";
import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { PluralField } from "../PluralField";
import { TitleOverrideField } from "../TitleOverrideField";
import { useStaffFields } from "./StaffFields.hooks";
import { TeacherCourses } from "./TeacherCourses";
import type { StaffFieldsProps } from "./StaffFields.types";

// Everything a staff card on the website is made of, in the order it reads.
export const StaffFields = (props: StaffFieldsProps) => {
  const { person, divisionOptions } = props;
  const { honorificOptions, roleOptions, genderOptions, principalWarning, isTeacher } = useStaffFields(props);

  return (
    <CardSection isFlush title={PERSON_DIALOG_COPY.detailsTitle}>
      <PluralField person={person} />
      <div className={cn("grid grid-cols-1 gap-5", !person.isPlural && "sm:grid-cols-[8rem_minmax(0,1fr)]")}>
        {!person.isPlural && (
          <SelectField<string>
            label={PERSON_DIALOG_COPY.honorificLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.Honorific}
            effectiveValue={person.honorific ?? ""}
            options={honorificOptions}
          />
        )}
        <div id={getPersonInputId(person.id, PersonFocusField.Name)}>
          <TextField
            label={person.isPlural ? PERSON_DIALOG_COPY.pluralNamesLabel : PERSON_DIALOG_COPY.nameLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.FullName}
            inputId={getPersonInputId(person.id, PersonField.FullName)}
            effectiveValue={person.fullName}
            placeholder={person.isPlural ? PERSON_DIALOG_COPY.pluralNamesPlaceholder : PERSON_DIALOG_COPY.namePlaceholder}
            isRequired
          />
        </div>
      </div>
      <div className={cn("grid grid-cols-1 gap-5", !person.isPlural && "sm:grid-cols-2")}>
        <div id={getPersonInputId(person.id, PersonFocusField.Role)} className="flex flex-col gap-1">
          <SelectField<string>
            label={PERSON_DIALOG_COPY.roleLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.Role}
            effectiveValue={person.role}
            options={roleOptions}
          />
          {principalWarning && <p className="m-0 text-xs text-[color:var(--color-warning)]">{principalWarning}</p>}
        </div>
        {!person.isPlural && (
          <SelectField<string>
            label={PERSON_DIALOG_COPY.genderLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.Gender}
            effectiveValue={person.gender}
            options={genderOptions}
          />
        )}
      </div>
      <TitleOverrideField person={person} />
      <SelectField<string>
        label={PERSON_DIALOG_COPY.divisionLabel}
        tableName={PEOPLE_TABLE}
        rowId={person.id}
        field={PersonField.DivisionId}
        effectiveValue={person.divisionId}
        options={divisionOptions}
        placeholder={PERSON_DIALOG_COPY.divisionPlaceholder}
      />
      {isTeacher && <TeacherCourses person={person} />}
      {isTeacher && (
        <div className="flex min-w-0 flex-col gap-2">
          <MarkdownField
            label={PERSON_DIALOG_COPY.bioLabel}
            tableName={PEOPLE_TABLE}
            rowId={person.id}
            field={PersonField.BioMd}
            effectiveValue={person.bioMd}
            rows={PERSON_BIO_ROWS}
          />
          <p className="m-0 text-xs text-[color:var(--color-muted)]">{PERSON_DIALOG_COPY.bioHint}</p>
        </div>
      )}
      <div id={getPersonInputId(person.id, PersonFocusField.Visibility)}>
        <SwitchField
          label={PERSON_DIALOG_COPY.showOnSiteLabel}
          tableName={PEOPLE_TABLE}
          rowId={person.id}
          field={PersonField.ShowOnSite}
          effectiveValue={person.showOnSite}
        />
      </div>
    </CardSection>
  );
};
