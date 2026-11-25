import { Button } from "antd";

import type { AthleticsEmptyStateProps } from "./AthleticsEmptyState.types";

// Nothing here yet: says what to add and offers the first step.
export const AthleticsEmptyState = (props: AthleticsEmptyStateProps) => {
  const { title, hint, actionLabel, onAction } = props;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-white)] px-5 py-5">
      <div className="flex min-w-0 flex-col gap-1">
        <h3 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{title}</h3>
        <p className="m-0 max-w-[54ch] text-sm text-[color:var(--color-muted)]">{hint}</p>
      </div>
      <Button type="primary" onClick={onAction}>
        {actionLabel}
      </Button>
    </div>
  );
};
