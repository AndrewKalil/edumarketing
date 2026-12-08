import { useCallback, useMemo } from "react";
import { PersonCategory, getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";

import { PEOPLE_META_SEPARATOR, PEOPLE_PAGE_COPY, PersonStatus } from "../PeoplePage.constants";
import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonRowProps } from "./PersonRow.types";

export const usePersonRow = (props: PersonRowProps) => {
  const { entry, divisionName, onOpen, onArchive, onRestore } = props;
  const { person, status } = entry;

  const displayName = useMemo(() => {
    const text = getPersonDisplayName(person);
    if (text) return { text, isPlaceholder: false };
    const placeholder =
      person.category === PersonCategory.Student ? PEOPLE_PAGE_COPY.untitledStudent : PEOPLE_PAGE_COPY.untitledStaff;
    return { text: placeholder, isPlaceholder: true };
  }, [person]);

  // The title is what visitors read, then the division: "Teacher, High school".
  const metaLine = [getPersonTitle(person), divisionName].filter(Boolean).join(PEOPLE_META_SEPARATOR);

  const onOpenHandler = useCallback(() => onOpen(person.id), [onOpen, person.id]);
  const onOpenIssueHandler = useCallback((focus: PersonFocusField) => onOpen(person.id, focus), [onOpen, person.id]);
  const onArchiveHandler = useCallback(() => onArchive(person.id), [onArchive, person.id]);
  const onRestoreHandler = useCallback(() => onRestore(person.id), [onRestore, person.id]);

  return {
    displayName,
    metaLine,
    isArchived: status === PersonStatus.Archived,
    onOpenHandler,
    onOpenIssueHandler,
    onArchiveHandler,
    onRestoreHandler,
  };
};
