import { useCallback, useMemo } from "react";
import { PersonCategory, getPersonDisplayName } from "@edumarketing/domain";

import { PEOPLE_PAGE_COPY } from "../../PeoplePage.constants";
import { needsConsent } from "../../PeoplePage.utils";
import { PERSON_CONSENT_REASON } from "../ConsentCard/ConsentCard.constants";
import type { PersonDialogHeaderProps } from "./PersonDialogHeader.types";

export const usePersonDialogHeader = (props: PersonDialogHeaderProps) => {
  const { entry, onRestore } = props;
  const { person } = entry;

  const displayName = useMemo(
    () =>
      getPersonDisplayName(person) ||
      (person.category === PersonCategory.Student ? PEOPLE_PAGE_COPY.untitledStudent : PEOPLE_PAGE_COPY.untitledStaff),
    [person],
  );
  const reason = needsConsent(person) ? PERSON_CONSENT_REASON : null;

  const onRestoreHandler = useCallback(() => onRestore(person.id), [onRestore, person.id]);

  return { displayName, reason, onRestoreHandler };
};
