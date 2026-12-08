import { Link } from "react-router-dom";

import { DIVISIONS_LINK } from "../../PeoplePage.constants";
import { getLeadsLabel } from "../../PeoplePage.utils";
import type { PersonLeadsNoteProps } from "./PersonLeadsNote.types";

// Leadership is set on the division, not here; this only says what the person leads and where to change it.
export const PersonLeadsNote = (props: PersonLeadsNoteProps) => {
  const { personId, divisions } = props;
  const leadsLabel = getLeadsLabel(personId, divisions);

  if (!leadsLabel) return null;

  return (
    <p className="m-0 text-sm text-[color:var(--color-muted)]">
      <Link to={DIVISIONS_LINK} className="text-[color:var(--color-primary)] hover:underline">
        {leadsLabel}
      </Link>
    </p>
  );
};
