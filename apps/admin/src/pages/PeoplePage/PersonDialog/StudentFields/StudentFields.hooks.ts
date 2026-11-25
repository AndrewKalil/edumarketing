import { useMemo } from "react";
import { PERSON_GENDER_LABELS, getPersonRoleOptions } from "@edumarketing/domain";

import type { StudentFieldsProps } from "./StudentFields.types";

export const useStudentFields = (props: StudentFieldsProps) => {
  const { person, schoolYears } = props;

  const roleOptions = useMemo(() => getPersonRoleOptions(person.category, person.gender), [person.category, person.gender]);
  const genderOptions = useMemo(
    () => Object.entries(PERSON_GENDER_LABELS).map(([value, label]) => ({ value, label })),
    [],
  );
  const yearOptions = useMemo(
    () => schoolYears.filter((year) => year.archivedAt === null).map((year) => ({ value: year.id, label: year.label })),
    [schoolYears],
  );

  return { roleOptions, genderOptions, yearOptions };
};
