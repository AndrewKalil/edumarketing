import { Check, Circle } from "lucide-react";
import { Link } from "react-router-dom";

import { NAVIGATION_ICON_SIZE, NAVIGATION_ICON_STROKE_WIDTH } from "~constants";

import { CHECKLIST_COPY } from "../FirstRunChecklist.constants";
import type { ChecklistItemProps } from "./ChecklistItem.types";

// State is spoken as text ("Done" / "To do"), not only shown by the icon.
export const ChecklistItem = (props: ChecklistItemProps) => {
  const { item, to } = props;
  const { label, isDone } = item;
  const StateIcon = isDone ? Check : Circle;

  return (
    <li className="border-b border-[color:var(--color-line)] last:border-0">
      <Link
        to={to}
        className="flex items-center gap-3 px-1 py-2.5 text-[color:var(--color-ink)] no-underline hover:bg-[color:var(--color-tint-hover)]"
      >
        <StateIcon
          size={NAVIGATION_ICON_SIZE}
          strokeWidth={NAVIGATION_ICON_STROKE_WIDTH}
          className={isDone ? "text-[color:var(--color-primary)]" : "text-[color:var(--color-muted)]"}
          aria-hidden
        />
        <span className={isDone ? "flex-1 text-sm text-[color:var(--color-muted)] line-through" : "flex-1 text-sm"}>
          {label}
        </span>
        <span className="shrink-0 text-sm font-semibold text-[color:var(--color-primary)]">
          {isDone ? CHECKLIST_COPY.done : CHECKLIST_COPY.todo}
        </span>
      </Link>
    </li>
  );
};
