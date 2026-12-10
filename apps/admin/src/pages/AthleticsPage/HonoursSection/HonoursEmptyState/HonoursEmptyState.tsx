import { Button } from "antd";
import { Plus } from "lucide-react";

import { HONOUR_ICON_SIZE, HONOURS_EMPTY_COPY } from "../HonoursSection.constants";
import type { HonoursEmptyStateProps } from "./HonoursEmptyState.types";

// Nothing here yet: says what an honour is and offers the first step.
export const HonoursEmptyState = (props: HonoursEmptyStateProps) => {
  const { isReadOnly, onAdd } = props;

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{HONOURS_EMPTY_COPY.title}</h2>
      <p className="m-0 max-w-[48ch] text-sm text-[color:var(--color-muted)]">{HONOURS_EMPTY_COPY.hint}</p>
      <Button
        type="primary"
        disabled={isReadOnly}
        icon={<Plus size={HONOUR_ICON_SIZE} aria-hidden="true" />}
        onClick={onAdd}
      >
        {HONOURS_EMPTY_COPY.action}
      </Button>
    </div>
  );
};
