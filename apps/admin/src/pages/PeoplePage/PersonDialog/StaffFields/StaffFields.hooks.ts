import { useMemo } from "react";
import {
  PERSON_GENDER_LABELS,
  PERSON_HONORIFICS,
  PersonRole,
  getDuplicatePrincipal,
  getPersonDisplayName,
  getPersonRoleOptions,
} from "@edumarketing/domain";

import { TEACHER_ROLES } from "../../PeoplePage.constants";
import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import type { StaffFieldsProps } from "./StaffFields.types";

export const useStaffFields = (props: StaffFieldsProps) => {
  const { person, people } = props;

  const honorificOptions = useMemo(
    () => [
      { value: "", label: PERSON_DIALOG_COPY.honorificNone },
      ...PERSON_HONORIFICS.map((honorific) => ({ value: honorific, label: honorific })),
    ],
    [],
  );
  const roleOptions = useMemo(() => getPersonRoleOptions(person.category, person.gender), [person.category, person.gender]);
  const genderOptions = useMemo(
    () => Object.entries(PERSON_GENDER_LABELS).map(([value, label]) => ({ value, label })),
    [],
  );

  // The home page shows only the first principal, so a second one is worth a warning.
  const principalWarning = useMemo(() => {
    if (person.role !== PersonRole.Principal) return null;
    const other = getDuplicatePrincipal(people, person.id);
    return other === null ? null : PERSON_DIALOG_COPY.principalWarning(getPersonDisplayName(other));
  }, [person.role, person.id, people]);

  const isTeacher = TEACHER_ROLES.includes(person.role);

  return { honorificOptions, roleOptions, genderOptions, principalWarning, isTeacher };
};
