import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { PEOPLE_CONSENT_MISSING, PEOPLE_PARAMS, PeopleTab, PersonFocusField } from "../PeoplePage.constants";

const parseTab = (value: string | null): PeopleTab => (value === PeopleTab.Students ? PeopleTab.Students : PeopleTab.Staff);

const parseFocus = (value: string | null): PersonFocusField | null =>
  Object.values(PersonFocusField).find((focus) => focus === value) ?? null;

// Tab, year, consent and division filters and the open person are all URL state, so a link from Review or the dashboard can open them.
export const usePeopleParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const setTab = useCallback(
    (tab: PeopleTab) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set(PEOPLE_PARAMS.tab, tab);
          next.delete(PEOPLE_PARAMS.consent);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const setYear = useCallback(
    (yearId: string) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set(PEOPLE_PARAMS.year, yearId);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const setNeedsConsentOnly = useCallback(
    (isOn: boolean) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (isOn) next.set(PEOPLE_PARAMS.consent, PEOPLE_CONSENT_MISSING);
          else next.delete(PEOPLE_PARAMS.consent);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const setDivision = useCallback(
    (divisionId: string) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (divisionId) next.set(PEOPLE_PARAMS.division, divisionId);
          else next.delete(PEOPLE_PARAMS.division);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  const openPerson = useCallback(
    (personId: string, focus?: PersonFocusField) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set(PEOPLE_PARAMS.edit, personId);
        if (focus) next.set(PEOPLE_PARAMS.focus, focus);
        else next.delete(PEOPLE_PARAMS.focus);
        return next;
      }),
    [setSearchParams],
  );

  const closePerson = useCallback(
    () =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.delete(PEOPLE_PARAMS.edit);
          next.delete(PEOPLE_PARAMS.focus);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return {
    tab: parseTab(searchParams.get(PEOPLE_PARAMS.tab)),
    yearId: searchParams.get(PEOPLE_PARAMS.year),
    needsConsentOnly: searchParams.get(PEOPLE_PARAMS.consent) === PEOPLE_CONSENT_MISSING,
    divisionId: searchParams.get(PEOPLE_PARAMS.division) ?? "",
    editId: searchParams.get(PEOPLE_PARAMS.edit),
    focus: parseFocus(searchParams.get(PEOPLE_PARAMS.focus)),
    setTab,
    setYear,
    setNeedsConsentOnly,
    setDivision,
    openPerson,
    closePerson,
  };
};
