import { Button } from "antd";

import { UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import type { UniformsEmptyStateProps } from "./UniformsEmptyState.types";

// No groups yet: says what the website does about it and offers the first step.
export const UniformsEmptyState = (props: UniformsEmptyStateProps) => {
  const { onAddGroup } = props;

  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-white)] px-6 py-7">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{UNIFORMS_PAGE_COPY.emptyTitle}</h2>
        <p className="m-0 max-w-[54ch] text-sm text-[color:var(--color-muted)]">{UNIFORMS_PAGE_COPY.emptyHint}</p>
      </div>
      <Button type="primary" onClick={onAddGroup}>
        {UNIFORMS_PAGE_COPY.addFirstGroup}
      </Button>
    </div>
  );
};
