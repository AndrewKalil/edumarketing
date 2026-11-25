import { ListPlus } from "lucide-react";

import type { RepeaterEmptyStateProps } from "../RepeaterCard.types";

const EMPTY_ICON_SIZE = 22;

// What the list is for, with no box and no button: adding is the plus in the card header.
export const RepeaterEmptyState = (props: RepeaterEmptyStateProps) => {
  const { title, hint, icon } = props;

  return (
    <div className="flex flex-col items-center gap-2 py-6 text-center">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-full bg-[color:var(--color-tint-1)] text-[color:var(--color-primary)]"
      >
        {icon ?? <ListPlus size={EMPTY_ICON_SIZE} />}
      </span>
      <p className="m-0 font-semibold text-[color:var(--color-ink)]">{title}</p>
      <p className="m-0 max-w-xs text-sm text-[color:var(--color-muted)]">{hint}</p>
    </div>
  );
};
