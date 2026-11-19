import { REVIEWER_HEADER_COPY } from "./ReviewerHeader.constants";
import type { ReviewerHeaderProps } from "./ReviewerHeader.types";

// Reviewer mode: whose changes these are and the note they submitted with. Read-only for the reviewer.
export const ReviewerHeader = (props: ReviewerHeaderProps) => {
  const { ownerName, note } = props;

  return (
    <header className="flex flex-col gap-1">
      <h2 className="m-0 text-lg font-semibold">{`${REVIEWER_HEADER_COPY.changesFrom} ${ownerName ?? REVIEWER_HEADER_COPY.someone}`}</h2>
      {note ? <p className="m-0 text-[color:var(--color-ink-2)]">{`${REVIEWER_HEADER_COPY.note} ${note}`}</p> : null}
    </header>
  );
};
