import { useCallback, useMemo } from "react";
import { PERSON_DIVISION_LABELS, PersonCategory, getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";

import { PEOPLE_PAGE_COPY, PersonStatus } from "../PeoplePage.constants";
import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonRowProps } from "./PersonRow.types";

export const usePersonRow = (props: PersonRowProps) => {
  const { entry, onOpen, onArchive, onRestore } = props;
  const { person, status } = entry;

  const displayName = useMemo(() => {
    const text = getPersonDisplayName(person);
    if (text) return { text, isPlaceholder: false };
    const placeholder =
      person.category === PersonCategory.Student ? PEOPLE_PAGE_COPY.untitledStudent : PEOPLE_PAGE_COPY.untitledStaff;
    return { text: placeholder, isPlaceholder: true };
  }, [person]);

  // The title is what visitors read; staff also see their division, students are already filtered by year.
  const websiteTitle = getPersonTitle(person);
  const meta = person.category === PersonCategory.Staff && person.division ? PERSON_DIVISION_LABELS[person.division] : "";

  const onOpenHandler = useCallback(() => onOpen(person.id), [onOpen, person.id]);
  const onOpenIssueHandler = useCallback((focus: PersonFocusField) => onOpen(person.id, focus), [onOpen, person.id]);
  const onArchiveHandler = useCallback(() => onArchive(person.id), [onArchive, person.id]);
  const onRestoreHandler = useCallback(() => onRestore(person.id), [onRestore, person.id]);

  return {
    displayName,
    websiteTitle,
    meta,
    isArchived: status === PersonStatus.Archived,
    onOpenHandler,
    onOpenIssueHandler,
    onArchiveHandler,
    onRestoreHandler,
  };
};
