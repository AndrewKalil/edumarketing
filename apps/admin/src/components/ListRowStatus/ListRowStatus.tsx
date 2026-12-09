import { EyeOff } from "lucide-react";

import { LIST_ROW_STATUS_COPY, LIST_ROW_STATUS_ICON_SIZE, ListRowStatusKind } from "./ListRowStatus.constants";
import type { ListRowStatusProps } from "./ListRowStatus.types";

// The one exception a list row flags: not shown on the website, or something to fill in (amber dot).
export const ListRowStatus = (props: ListRowStatusProps) => {
  const { kind, label } = props;

  if (kind === ListRowStatusKind.Hidden) {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-[color:var(--color-muted)]">
        <EyeOff size={LIST_ROW_STATUS_ICON_SIZE} aria-hidden="true" />
        {LIST_ROW_STATUS_COPY.hidden}
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] text-[color:var(--color-ink)]">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[color:var(--color-warning)]" />
      {label}
    </span>
  );
};
