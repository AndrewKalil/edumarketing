import { TERMS_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";
import { formatCalendarDay } from "~utils";

import type { TermRowProps } from "./TermRow.types";

export const TermRow = (props: TermRowProps) => {
  const { term } = props;
  const { name, startsOn, endsOn, midtermNote } = term;

  return (
    <tr>
      <td>
        <b>{name}</b>
      </td>
      {startsOn || endsOn ? (
        <>
          <td>{startsOn ? formatCalendarDay(startsOn) : TERMS_COPY.toBeConfirmed}</td>
          <td>{midtermNote ?? TERMS_COPY.noMidterm}</td>
          <td>{endsOn ? formatCalendarDay(endsOn) : TERMS_COPY.toBeConfirmed}</td>
        </>
      ) : (
        <td className={ui.muted} colSpan={3}>
          {TERMS_COPY.toBeConfirmed}
        </td>
      )}
    </tr>
  );
};
