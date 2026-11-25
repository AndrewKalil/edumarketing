import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { ATHLETICS_PARAMS, TeamFocusField } from "../AthleticsPage.constants";

const parseFocus = (value: string | null): TeamFocusField | null =>
  Object.values(TeamFocusField).find((focus) => focus === value) ?? null;

// The open team is URL state, so a link from Review or the dashboard can open it.
export const useAthleticsParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const openTeam = useCallback(
    (teamId: string, focus?: TeamFocusField) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set(ATHLETICS_PARAMS.edit, teamId);
        if (focus) next.set(ATHLETICS_PARAMS.focus, focus);
        else next.delete(ATHLETICS_PARAMS.focus);
        return next;
      }),
    [setSearchParams],
  );

  const closeTeam = useCallback(
    () =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.delete(ATHLETICS_PARAMS.edit);
          next.delete(ATHLETICS_PARAMS.focus);
          return next;
        },
        { replace: true },
      ),
    [setSearchParams],
  );

  return {
    editId: searchParams.get(ATHLETICS_PARAMS.edit),
    focus: parseFocus(searchParams.get(ATHLETICS_PARAMS.focus)),
    openTeam,
    closeTeam,
  };
};
