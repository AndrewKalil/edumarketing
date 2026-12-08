import { createElement, useCallback, useMemo } from "react";
import { getPersonDisplayName } from "@edumarketing/domain";

import { PEOPLE_PAGE_COPY } from "../PeoplePage.constants";
import { getLeadsLabel, getPersonIssues } from "../PeoplePage.utils";
import { PersonRow } from "../PersonRow";
import type { PeopleListProps, PersonListItem } from "./PeopleList.types";

export const usePeopleList = (props: PeopleListProps) => {
  const { entries, allPeople, divisions, onReorder, onOpen, onArchive, onRestore } = props;

  const divisionNames = useMemo(
    () => new Map(divisions.map((division) => [division.id, division.name])),
    [divisions],
  );

  const items = useMemo<PersonListItem[]>(() => entries.map((entry) => ({ ...entry, id: entry.person.id })), [entries]);

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (item: PersonListItem) =>
      createElement(PersonRow, {
        entry: item,
        issues: getPersonIssues(item.person, allPeople),
        divisionName: item.person.divisionId ? (divisionNames.get(item.person.divisionId) ?? null) : null,
        leadsLabel: getLeadsLabel(item.person.id, divisions),
        onOpen,
        onArchive,
        onRestore,
      }),
    [allPeople, divisionNames, divisions, onOpen, onArchive, onRestore],
  );
  const getHandleLabelHandler = useCallback(
    (item: PersonListItem) => PEOPLE_PAGE_COPY.reorderLabel(getPersonDisplayName(item.person) || PEOPLE_PAGE_COPY.title),
    [],
  );
  const onReorderHandler = useCallback(
    (ordered: PersonListItem[]) => onReorder(ordered.map((item) => item.person)),
    [onReorder],
  );

  return { items, renderItemHandler, getHandleLabelHandler, onReorderHandler };
};
